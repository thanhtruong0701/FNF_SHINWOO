<template>
    <v-container fluid v-resize="onResize">
        <v-row dense>
            <v-col cols="12">
                <div class="d-flex justify-end">
                    <BaseButton icon_type="search" :btn_text="$t('search')" @onclick="onClickButton('btnOnSearch')" :disabled="isProcessing" />
                    <BaseButton icon_type="process" :btn_text="$t('process')" @onclick="onClickButton('btnProcess')" :disabled="isProcessing" />
                    <BaseButton icon_type="excel" :btn_text="$t('report')" @onclick="onClickButton('btnPrint')" :disabled="isProcessing" />
                </div>
            </v-col>
        </v-row>
        <v-row dense>
            <v-col cols="2">
              <BaseSelect outlined :label="$t('company')" v-model="selectedCompany" :lstData="companyList" item-text="TEXT" item-value="PK"/>
            </v-col>
            <v-col cols="2" class="pl-3">
                <BaseSelect outlined :label="$t('biz_place')" v-model="lstBizPlace" :lstData="bizPlaceList" item-text="NAME" item-value="PK" /> 
            </v-col>
            <v-col cols="1" class="pl-2">
                <date-control type="months" @returnValue="dt_month = $event" ></date-control>
            </v-col>
            <v-col cols="2" class="pl-3">
                <BaseSelect outlined :label="$t('origin')" v-model="lstOrigin" :lstData="originList" item-text="NAME" item-value="CODE" :text-all="$t('all')"/>
            </v-col>
            <v-col cols="2" class="pl-3">
                <BaseInput outlined :label="$t('code_name')" v-model="txtCodeName"/>
            </v-col>
            <v-col cols="3">
                <v-row no-gutters>
                    <v-col md="6">
                        <BaseInput outlined :label="$t('so_no')" v-model="txtSoNo"/>
                    </v-col>
                    <v-col md="6" class="pl-2">
                        <BaseInput outlined :label="$t('po_no')" v-model="txtPoNo"/>
                    </v-col>
                </v-row>
            </v-col>
            <v-col cols="12">
                <DataGridView 
                    select_mode="Single" 
                    ref="gridData" 
                    :header="header_Name"
                    :max_height="limitHeight" 
                    sel_procedure="AC_SEL_6090190" 
                    :filter_paras="[
                      this.selectedCompany,
                      this.lstBizPlace,
                      this.dt_month, 
                      this.lstOrigin,
                      this.txtCodeName,
                      this.txtSoNo,
                      this.txtPoNo,
                    ]"
                    @onRowPrepared="onRowPrepared"
                />
            </v-col>
        </v-row>
    <confirm-dialog ref="refConfirmDialog"     @onConfirm="confirmProcess" ></confirm-dialog>
    </v-container>
</template>

<script>
import FreeItemDialog from '@/components/dialog/FreeItemDialog'
import moment from "moment";
export default {
    layout: 'default',
    middleware: 'user',
    components: {
      DateControl: () => import("@/components/control/DateControl"),
      FreeItemDialog,
      ConfirmDialog: () => import("@/components/dialog/ConfirmDialog"),
      CostCenterDialog: () => import("@/components/dialog/CostCenterDialog")
    },
    data() {
        return {
            selectedCompany : "",
            companyList : [],
            dt_month: '',
            bizPlaceList : [],
            lstBizPlace :'',
            originList : [],
            lstOrigin : '',
            txtCodeName : '',
            txtSoNo : '',
            txtPoNo : '',
            dynamicHeaders : [],
            header_Group: [],
            header_Name: [],
            header_pk : null,
            selectList:[],
            txt_item_pk :null,
        }
    },
    watch: {
        selectedCompany(val) {
            if(val) {
                this.getHeaderList();
                this.getBizPlace();
            }
        }
    },
   created() {
      this.getListCodes();
     // this.getDynamicHeaders();
    },
    computed: {
        user() {
        return this.$store.getters["auth/user"];
        },
        limitHeight() {
            return this.windowHeight - 200;
        },
    },
    mounted()
    {
        this.selectedCompany = this.user.TCO_COMPANY_PK;
    },
    methods: {
        async getListCodes() {
          const dso_company_list = { type: 'list', selpro: 'SYS_SEL_LIST_COMPANY', para: [ this.user.PK ] }
          this.companyList = await this._dsoCall(dso_company_list, 'select', false)
          this.selectedCompany = this.companyList[0].PK;

          const parentCodes = [
                "CODC0120",
            ];
          const results = await this._getCommonCode2(
                parentCodes,
                this.selectedCompany
            );
          this.originList = results[0]; //CODC0120
          this.lstOrigin  = "OS";
        },
        async getHeaderList(){
           const dso_allocation_list = {
                type: "list",
                selpro: "AC_SEL_6090190_HEADER",
                para: ['',this.selectedCompany],
            };
            this.header_Group = await this._dsoCall(dso_allocation_list,"select", false);
            //console.log( this.header_Group)
            if (this.header_Group.length > 0) {
                this.gridData();
            }
        },
        onRowPrepared(e) {
            if (e.rowType === "data") {
                if (e.data.PK == '0' && e.data.AR_TYPE == null && e.data.SO_NO == null)
                {
                    e.rowElement.style.backgroundColor = "#A2D2FF";
                }
                if (e.data.PK == '-1' && e.data.PO_NO == 'Grand Total')
                {
                    e.rowElement.style.backgroundColor = "#C5F7D9";
                }
            }
         },
        async onClickButton(obj){
            switch(obj){
                case 'btnOnSearch':
                    this.$refs.gridData.loadData();
                break;
                case'btnProcess':
                   // this.onProcess();
                    this.$refs.refConfirmDialog.showConfirm(this.$t("do_you_want_to_process"));
                break;
                case'btnPrint':
                    this.onReport();
                break;
                
            }
        },
        async confirmProcess()
        {
            const dso = {
                    type: "process",
                    updpro: "AC_PRO_6090190_PROCESS",
                    para: [this.dt_month, this.selectedCompany]
                };
                const result = await this._dsoCall(dso1, "process", false);
                if (result != undefined && result && result[0].STATUS) {
                this.showNotification(
                        "success",
                        this.$t(result2[0].STATUS),
                        "",
                        5000
                    );
                }
        },
        async getBizPlace()
        {
            this.bizPlaceList = [];
            const dso_bizplace_list = {
                                type: 'list',
                                selpro: 'SYS_SEL_BIZ_PLACE_V2',
                                para: [this.selectedCompany, this.user.PK]
                                }
            this.bizPlaceList = await this._dsoCall(dso_bizplace_list, 'select', false)
            if(this.bizPlaceList.length > 0)
            {
                this.lstBizPlace = this.bizPlaceList[0].PK;
            }
        },
        //===========================================================================================================
        gridData() {
            //console.log(this.header_Group);
            const self = this;
            let head2 = [];
            let head3 = [];
            this.header1 = [
                {
                    dataField: 'PO_NO',
                    caption: this.$t('po_no'),
                    width: 100,
                    allowMerge: true
                },
                {
                    dataField: 'AR_TYPE',
                    caption: this.$t('ar_type'),
                    allowEditing: false,
                    width: 120
                },
                {
                    dataField: 'SO_NO',
                    caption: this.$t('so_no'),
                    allowEditing: false,
                    width: 120
                },
                {
                    dataField: 'ITEM_CODE',
                    caption: this.$t('item_code'),
                    allowEditing: false,
                    width: 150
                },
                {
                    dataField: 'ITEM_NAME',
                    caption: this.$t('item_nm'),
                    allowEditing: false,
                    width: 150
                },
                {
                    dataField: 'QTY',
                    caption: this.$t('qty'),
                    allowEditing: false,
                    width: 150,
                    dataType: 'number',
                    formatFloat: 2,
                },
                {
                    dataField: 'UNIT',
                    caption: this.$t('unit'),
                    allowEditing: false,
                    width: 150,
                    dataType: 'number',
                    formatFloat: 2,
                },
                {
                    dataField: 'AR_PRICE',
                    caption: this.$t('unit_price'),
                    allowEditing: false,
                    width: 150,
                    dataType: 'number',
                    formatFloat: 2,
                },
                {
                    dataField: 'AR_AMOUNT',
                    caption: this.$t('sales_revenue'),
                    allowEditing: false,
                    width: 150,
                    dataType: 'number',
                    formatFloat: 2,
                },
                {
                    dataField: 'COST_QTY',
                    caption: this.$t('cost_qty'),
                    allowEditing: false,
                    width: 150,
                    dataType: 'number',
                    formatFloat: 2,
                },
                {
                    dataField: 'COST_PRICE',
                    caption: this.$t('unit_cost'),
                    allowEditing: false,
                    width: 150,
                    dataType: 'number',
                    formatFloat: 2,
                },
                {
                    dataField: 'COST_AMT',
                    caption: this.$t('cogs(v)'),
                    allowEditing: false,
                    width: 150,
                    dataType: 'number',
                    formatFloat: 2,
                },
                {
                    dataField: 'MINUS_COGS',
                    caption: this.$t('tax_refund'),
                    allowEditing: false,
                    width: 150,
                    dataType: 'number',
                    formatFloat: 2,
                },
                {
                    dataField: 'CM_AMT',
                    caption: this.$t('cogs'),
                    allowEditing: false,
                    width: 150,
                    dataType: 'number',
                    formatFloat: 2,
                },
                {
                    dataField: 'ARCM_AMT',
                    caption: this.$t('gross_profit'),
                    allowEditing: false,
                    width: 150,
                    dataType: 'number',
                    formatFloat: 2,
                }
            ];

            let header_nm_main = "";
            let header_datafield = "";
            for (let i = 0; i < this.header_Group.length; i++) {

                header_nm_main = this.header_Group[i].CODE_TYPE_NM.trim();
                header_datafield = "SUM"+"("+"COL" + this.header_Group[i].PK + ")";
            
                head2 = [];
                head2 = [
                    {
                        dataField: header_datafield,
                        caption: this.$t(header_nm_main),
                        editable: false,
                        width: 180,
                        dataType: 'number',
                        formatFloat: 2,
                    },
            
                ];
                this.header1 = this.header1.concat(head2);
            }
           head3 = [
                {
                    dataField: 'TOTAL_EXP_AMT',
                    caption: this.$t('sa_expense'),
                    width: 100,
                },
                {
                    dataField: 'PROFIT_LOSS_AMT',
                    caption: this.$t('operating_income'),
                    allowEditing: false,
                    width: 120
                },
                {
                    dataField: 'PROFIT_LOSS_RATE',
                    caption: this.$t('(%)'),
                    allowEditing: false,
                    width: 120
                },
            ];
            this.header1 = this.header1.concat(head3);
            this.header_Name = this.header1;
        },
        async onReport() {
            let report_path = "report/60/90/rpt_6090190_Profit&Loss_SO_1.xlsx";
            let excel = [];
            
            let hiddenCols = [];

            let headerRows = [ ];
            let header1 = ["",	"", "PO No",	"AR Type",	"So No", "Item Code", "Item Name",	"Unit", "Unit Price", "Sales Revenue", "Cost Qty",	"Unit Cost", "Cogs(v)", "Gross Profit"];
            for (let i = 0; i < this.header_Group.length; i++) {
                header1.push(this.header_Group[i].CODE_TYPE_NM.trim())
            }
            header1.push("S&A Expense",	"Operating Income",	"(%)");
            headerRows[0]=header1;
            console.log(headerRows);

            let l_prinf_date = 'Print date ' + moment().format("DD/MM/YYYY");
            let l_month = "Month : " + moment(this.dt_month).format("MM/YYYY");
            var Company_info      = this.companyList.find(x => x.PK == this.selectedCompany); 
            let l_company = Company_info.TEXT;
            excel = [
                {
                sheet: 1,
                insertRange: [
                  { range: "A1:V4", data: { COMPANY : l_company, PRINF_DATE : l_prinf_date, MONTH: l_month}},//header
                ],
                insertHeader: [
                    {
                        startRow: 6,
                        column: "M", // cái này để copy cell+style ra cho nhung cot phia sau
                        merge: "row",// merge co 3 gia tri: row (merge tren cung 1 dong), column (merge tren cung 1 cot), cross(merge tren duoi theo cot truoc )
                        data: headerRows,
                    },
                ],
                insertRows: [
                    {
                        startRow: 7,
                        by: "index",
                        column: "F", 
                        proc: "AC_RPT_6090190",
                        params: [
                                this.selectedCompany,
                                this.lstBizPlace,
                                this.dt_month, 
                                this.lstOrigin,
                                this.txtCodeName,
                                this.txtSoNo,
                                this.txtPoNo,
                            ],
                        subStyle: { font: { bold: true, size: 11 }, 
                                fill: {
                                    type: 'pattern',
                                    pattern:'solid',
                                    fgColor : { argb: 'BDD7EE'},
                                    bgColor : { argb: 'BDD7EE'}
                                    } },
                        totalStyle: { font: { bold: true, size: 12, color: { argb: "fa0526" }  }, 
                                fill: {
                                    type: 'pattern',
                                    pattern:'solid',
                                    fgColor : { argb: 'CBFDCB'},
                                    bgColor : { argb: 'CBFDCB'}
                                    } },
                    },
                ],
                
                hideColumns: hiddenCols
                },
            ];
            const res = await this.$axios.$get("/dso/makereport", {
                responseType: "blob",
                params: { template: report_path, excel: JSON.stringify(excel) },
            });

            let file_nm =
                "rpt_6090190_Profit&Loss_SO_1" + "_" + this.user.USER_ID + ".xlsx";
            if (res && res.size > 0) {
                this._ExcelSaveAs(res, file_nm);
            } else {
                this.showNotification(
                "danger",
                this.$t("fail_to_export_report"),
                "",
                4000
                );
            }
        },

    }

}
</script>