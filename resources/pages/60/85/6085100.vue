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
            <v-col cols="3">
              <BaseSelect outlined :label="$t('company')" v-model="selectedCompany" :lstData="companyList" item-text="TEXT" item-value="PK"/>
            </v-col>
            <v-col cols="2" class="pl-3">
                <BaseSelect outlined :label="$t('biz_place')" v-model="lstBizPlace" :lstData="bizPlaceList" item-text="TEXT" item-value="PK" @change="getHeaderList" />
            </v-col>
            <v-col cols="2" class="pl-3">
                <BaseSelect outlined :label="$t('biz_center')" v-model="lstBizCenter" :lstData="bizCenterList" item-text="NAME" item-value="PK" />
            </v-col>
            <v-col cols="1" class="pl-2">
              <date-control type="months" @returnValue="dt_month = $event" ></date-control>
            </v-col>
            <v-col cols="2" class="pl-3">
                <BaseInput outlined :label="$t('prod')" v-model="txtGroupID" @keyPressEnter="onClickButton('btnOnSearch')"/>
            </v-col>
            <v-col cols="2" class="pl-3 pr-5"> 
                <BaseInput outlined :label="$t('pl')" v-model="txtPL" @keyPressEnter="onClickButton('btnOnSearch')"/>
            </v-col>
            <v-col cols="12">
                <DataGridView 
                    select_mode="Single" 
                    ref="gridData" 
                    :header="header_Name"
                    :max_height="limitHeight" 
                    sel_procedure="AC_SEL_6085100" 
                    :filter_paras="[
                      this.dt_month, 
                      this.txtGroupID,
                      this.lstBizCenter,
                      this.txtPL,
                      this.selectedCompany,
                      this.lstBizPlace,
                    ]"
                    @onRowPrepared="onRowPrepared"
                />
            </v-col>
        </v-row>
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
            bizCenterList : [],
            lstBizCenter : '',
            txtGroupID : '',
            txtPL : '',
            dynamicHeaders : [],
            header_Allo: [],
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
                this.getBizCenter();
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
          this.getBizPlace();
        },
        async getHeaderList(){
           const dso_allocation_list = {
                type: "list",
                selpro: "AC_SEL_6085100_HEADER",
                para: ['',this.selectedCompany, this.lstBizPlace],
            };
            this.header_Allo = await this._dsoCall(dso_allocation_list,"select", false);
            //console.log( this.header_Allo)
            if (this.header_Allo.length > 0) {
                this.gridData();
            }
        },
        onRowPrepared(e) {
            if (e.rowType === "data") {
                e.rowElement.style.fontWeight = "bold";
            }
         },
        async onClickButton(obj){
            switch(obj){
                case 'btnOnSearch':
                    this.$refs.gridData.loadData();
                break;
                case'btnProcess':
                    this.onProcess();
                break;
                case'btnPrint':
                    this.onPrint();
                break;
                
            }
        },
        async onProcess()
        {
            const dso = {
                    type: "process",
                    updpro: "AC_PRO_6085100_PROCESS",
                    para: [this.dt_month, this.txtGroupID, this.lstBizCenter, this.selectedCompany, this.lstBizPlace]
                };
                const result = await this._dsoCall(dso, "process", false);
                if (result != undefined && result && result[0].STATUS) {
                this.showNotification(
                        "success",
                        this.$t(result2[0].STATUS),
                        "",
                        5000
                    );
                }
        },
        async getBizCenter()
        {
            this.bizCenterList = [];
            const dso_bizcenter_list = {
                                type: 'list',
                                selpro: 'AC_SEL_BIZ_BY_COMPANY',
                                para: [this.selectedCompany]
                                }
            this.bizCenterList = await this._dsoCall(dso_bizcenter_list, 'select', false)
            if(this.bizCenterList.length > 0)
            {
                this.lstBizCenter = this.bizCenterList[0].PK;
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
            //console.log(this.header_Allo);
            const self = this;
            let head2 = [];
            this.header1 = [
                {
                    dataField: 'GROUP_NAME',
                    caption: this.$t('group_name'),
                    width: 250,
                    cellTemplate: "popup",
                    allowEditing: false,
                },
                {
                    dataField: 'GRP_ID',
                    caption: this.$t('group_id'),
                    allowEditing: false,
                    width: 120
                },
                {
                    dataField: 'GRP_NAME',
                    caption: this.$t('grp_name'),
                    allowEditing: false,
                    width: 120
                },
                {
                    dataField: 'PL_CD',
                    caption: this.$t('pl_cd'),
                    allowEditing: false,
                    width: 150
                }
            ];

            let header_nm_main = "";
            let header_datafield = "";
            for (let i = 0; i < this.header_Allo.length; i++) {

                header_nm_main = this.header_Allo[i].CODE_TYPE_NM.trim();
                header_datafield = "COL" + this.header_Allo[i].PK + "_5";
            
                head2 = [];
                head2 = [
                    {
                        dataField: header_datafield,
                        caption: this.$t(header_nm_main),
                        editable: false,
                        cssClass: "cell-align-right",
                        width: 100,
                        customizeText: function ({ value }) {
                        return `${self._formatNumber(value, 2)}`;
                        },
                    },
            
                ];
                this.header1 = this.header1.concat(head2);
            }
            this.header_Name = this.header1;
        },
        async onPrint() {
            let report_path = "report/60/85/rpt_6085100_Allocation_Raito_Inq.xlsx";
            let excel = [];
            
            let hiddenCols = [];

            let headerRows = [ ];
            let header1 = ["Group ID",	"Item ID",	"Item Name", "PL CD"];
            for (let i = 0; i < this.header_Allo.length; i++) {
                header1.push(this.header_Allo[i].CODE_TYPE_NM.trim())
            }
            headerRows[0]=header1;
            console.log(headerRows);

            let l_prinf_date = moment().format("DD/MM/YYYY");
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
                        column: "E", // cái này để copy cell+style ra cho nhung cot phia sau
                        merge: "row",// merge co 3 gia tri: row (merge tren cung 1 dong), column (merge tren cung 1 cot), cross(merge tren duoi theo cot truoc )
                        data: headerRows,
                    },
                ],
                insertRows: [
                    {
                        startRow: 7,
                        by: "index",
                        column: "E", 
                        proc: "AC_RPT_6085100",
                        params: [
                                this.dt_month, 
                                this.txtGroupID,
                                this.lstBizCenter,
                                this.txtPL,
                                this.selectedCompany
                            ],
                    },
                ],
                },
            ];
            const res = await this.$axios.$get("/dso/makereport", {
                responseType: "blob",
                params: { template: report_path, excel: JSON.stringify(excel) },
            });

            let file_nm =
                "rpt_6085100_Allocation_Raito_Inq" + "_" + this.user.USER_ID + ".xlsx";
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