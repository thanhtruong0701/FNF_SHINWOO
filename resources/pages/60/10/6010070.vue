<template>
<v-container fluid class="pa-0">
    <v-row no-gutters>
        <v-col cols="12">
            <!-- Search Panel & Action Buttons -->
            <v-row align="center" justify="center"> 
                <v-col cols="12">
                    <v-card outlined tile>
                        <v-container fluid class="pb-0">
                          <v-row dense align="center" justify="space-between">
                                <v-col cols="12" class="pl-7 pt-3 pb-3">
                                    <div class="d-flex justify-end">
                                        <BaseButton icon_type="search" :btn_text="$t('search')" @onclick="onClickButton('btnOnSearch')" :disabled="isProcessing" />
                                        <BaseButton icon_type="add_new" :btn_text="$t('addnew')" :disabled="false" @onclick="onClickButton('btnAddNew')" />
                                        <BaseButton icon_type="save" :btn_text="$t('save')" :disabled="false" @onclick="onClickButton('btnSave')" />
                                        <BaseButton icon_type="delete" :btn_text="$t('delete')" :disabled="false" @onclick="onClickButton('btnDelete')" />
                                        <BaseButton icon_type="excel" :btn_text="$t('excel')" :disabled="false" @onclick="onClickButton('btnPrint')" />
                                    </div>
                                </v-col>
                            </v-row>
                            <v-row dense align="center" justify="space-between">
                                <v-col cols="3" class="pl-2">
                                    <BaseSelect outlined :label="$t('company')" v-model="sel_Company" :lstData="companyList" item-text="TEXT" item-value="PK" />
                                </v-col>
                                <v-col cols="3" class="pl-2">
                                    <BaseSelect outlined :label="$t('biz_place')" v-model="sel_BizPlace" :lstData="bizPlaceList" item-value="PK" item-text="TEXT" />
                                </v-col>
                                <v-col cols="1" class="pl-2">
                                    <BaseDatePicker outlined v-model="dt_month" :label="$t('month')" month default></BaseDatePicker>
                                </v-col>
                                <v-col cols="2" class="pl-2">
                                    <BaseSelect outlined :label="$t('voucher_type')" v-model="sel_VoucherType" :lstData="voucherTypeList" item-text="NAME" item-value="CODE" :text_all="$t('all')" />
                                </v-col>
                                <v-col cols="3" class="pl-2">
                                    <BaseInput outlined :label="$t('book_voucher_no')" v-model="txt_BKVoucherNo" />
                                </v-col>
                            </v-row>
                        </v-container>
                    </v-card>
                </v-col>
            </v-row>
            <!-- Data Table -->
            <v-row align="center" justify="center">
                <v-col cols="12" class="py-0">
                    <v-card outlined tile v-resize="onResize">
                        <BaseGridView ref="gridData" 
                          :max_height="this.windowHeight - 320"
                          :header="GrdHeader" 
                          sel_procedure="AC_SEL_6010070_GRID" 
                          upd_procedure="AC_UPD_6010070_GRID" 
                          :filter_paras="[
                            this.sel_Company, 
                            this.sel_BizPlace,
                            this.dt_month,
                            this.txt_BKVoucherNo, 
                            this.sel_VoucherType, 
                          ]" 
                          :update_paras="[
                            'ROWNUM',
                            'PK',
                            'TCO_COMPANY_PK',
                            'TCO_BUSPLACE_PK',
                            'BOOK_VOUCHER_NO',
                            'BOOK_VOUCHER_NM',
                            'VOUCHER_TYPE',
                            'BOOK_VOUCHER_TYPE',
                            'STD_YM',
                            'ATTR1',
                            'ATTR2',
                            'ATTR3',
                            'ATTR4',
                            'ATTR5',
                            'ATTR6',
                            'ATTR7',
                            'ATTR8',
                            'ATTR9',
                            'ATTR10',
                            'USE_YN',
                        ]" 
                      select_mode="MultipleHideBox" :auto_load="false" @is_process="isProcessing = $event" @onSelectionChanged="onSelectionChanged" @openpopup="cellDblClick" />
                    </v-card>
                </v-col>
            </v-row>
        </v-col>
    </v-row>
</v-container>
</template>

<script>
import moment from "moment";
import ConfirmDialog from "@/components/dialog/ConfirmDialog";
export default {
    layout: 'default',
    middleware: 'user',

    components: {
        ConfirmDialog,
    },

    data: () => ({
        sel_Company: '',
        companyList: [],
        sel_BizPlace: '',
        bizPlaceList: [],
        dt_month : '',
        txt_BKVoucherNo: '',
        sel_VoucherType: '',
        voucherTypeList: [],

        selectedRowKeys: [],
        actionProcess  : '',
        actionDialog   : '',
    }),

    created() {
        this.sel_Company = this.user.TCO_COMPANY_PK;
        this.getListCodes();
    },

    computed: {
        user() {
            return this.$store.getters["auth/user"]
        },
        limitHeight() {
            return this.windowHeight - 260
        },
        GrdHeader() {
            return [{
                    dataField: "ROWNUM",
                    caption: this.$t("no"),
                    width: "100"
                },
                {
                    dataField: "BOOK_VOUCHER_NO",
                    caption: this.$t("bk_voucher_no"),
                    width: "100",
                    allowEditing: true,
                },
                {
                    dataField: "BOOK_VOUCHER_NM",
                    caption: this.$t("bk_voucher_nm"),
                    width: "100",
                    allowEditing: true,
                },
                {
                    dataField: "VOUCHER_TYPE",
                    caption: this.$t("voucher_type"),
                    width: "120",
                    allowEditing: true,
                    lookup: { 
                        dataSource: this.voucherTypeList, 
                        displayExpr:'NAME', 
                        valueExpr: 'CODE' 
                    },
                },
                {
                    dataField: "BOOK_VOUCHER_TYPE",
                    caption: this.$t("bk_voucher_type"),
                    width: "100",
                    allowEditing: true,
                },
                {
                    dataField: "STD_YM",
                    caption: this.$t("month"),
                    width: "100",
                    dataType: "month",
                    format: this.curLang.MONTH_FORMAT,
                    allowEditing: true,
                },
                {
                    dataField: "ATTR1",
                    caption: this.$t("attr1"),
                    allowEditing: true,
                },
                {
                    dataField: "ATTR2",
                    caption: this.$t("attr2"),
                    allowEditing: true,
                },
                {
                    dataField: "ATTR3",
                    caption: this.$t("attr3"),
                    allowEditing: true,
                },
                {
                    dataField: "ATTR4",
                    caption: this.$t("attr4"),
                    allowEditing: true,
                },
                {
                    dataField: "ATTR5",
                    caption: this.$t("attr5"),
                    allowEditing: true,
                },
                {
                    dataField: "ATTR6",
                    caption: this.$t("attr6"),
                    allowEditing: true,
                },
                {
                    dataField: "ATTR7",
                    caption: this.$t("attr7"),
                    allowEditing: true,
                },
                {
                    dataField: "ATTR8",
                    caption: this.$t("attr8"),
                    allowEditing: true,
                },
                {
                    dataField: "ATTR9",
                    caption: this.$t("attr9"),
                    allowEditing: true,
                },
                {
                    dataField: "ATTR10",
                    caption: this.$t("attr10"),
                    allowEditing: true,
                },
                {
                    dataField: "USE_YN",
                    caption: this.$t("use_yn"),
                    dataType: 'checkbox',
                    allowEditing: true,
                },
            ]
        },
    },

    methods: {
        async getListCodes() {
            const dso_company_list = {
                type: 'list',
                selpro: 'SYS_SEL_LIST_COMPANY',
                para: [this.user.PK]
            }
            this.companyList = await this._dsoCall(dso_company_list, 'select', false)
            this.voucherTypeList = await this._getCommonCode('ACBG0130', this.user.TCO_COMPANY_PK);
            this.getBizPlace();
        },
        /*************on Process Confirm*******************/
        onClickButton(action) {

            this.actionProcess = action;
            this.actionDialog = true;
            //console.log(this.active);
            switch (action) {
                case 'btnOnSearch':
                    this.$refs.gridData.loadData();
                    break;
                case 'btnAddNew':
                   // this.$refs.gridData.reRender();
                    console.log(this.$refs.gridData.getData());
                    this.$refs.gridData.onAdd({
                        ROWNUM : this.$refs.gridData.getData().length + 1,
                        PK: "",
                        TCO_COMPANY_PK: this.sel_Company,
                        TCO_BUSPLACE_PK: this.sel_BizPlace,
                        BOOK_VOUCHER_NO: "",
                        BOOK_VOUCHER_NM: "",
                        VOUCHER_TYPE: "",
                        BOOK_VOUCHER_TYPE: "",
                        STD_YM: this.dt_month,
                        ATTR1: "",
                        ATTR2: "",
                        ATTR3: "",
                        ATTR4: "",
                        ATTR5: "",
                        ATTR6: "",
                        ATTR7: "",
                        ATTR8: "",
                        ATTR9: "",
                        ATTR10: "",
                        USE_YN: "Y",
                    });
                    break;
                case 'btnSave':
                    //console.log(this.$refs.gridData.getData());
                    this.$refs.gridData.saveData();
                    break;
                case 'btnDelete':
                    this.$refs.gridData.deleteRows();
                  break;
                case 'btnPrint' :
                  this.onReport();
                  break;
            }
        },
        onSelectionChanged({data}) {
            this.selectedRowKeys = data;
        },
        cellDblClick(row) {},
      async getBizPlace() {
          this.bizPlaceList = [];
          const dso_bizplace_list = {
              type: 'list',
              selpro: 'SYS_SEL_BIZ_PLACE_v2',
              para: [this.user.TCO_COMPANY_PK, this.user.PK]
          }
          this.bizPlaceList = await this._dsoCall(dso_bizplace_list, 'select', false, 'acntStyle')
          if (this.bizPlaceList.length > 0) {
              this.sel_BizPlace = this.bizPlaceList[0].PK;
          }
      },
      /* REPORT EXCEL*/
      async onReport() 
        {
            let p_param = [this.sel_Company, 
                          this.sel_BizPlace, 
                          this.dt_month, 
                          this.txt_BKVoucherNo, 
                          this.sel_VoucherType
                        ];
            let report_path = "";
            let report_name = "";
            let excel = [];
            var BizPlace_info      = this.bizPlaceList.find(x => x.PK == this.sel_BizPlace); 
            let l_company = BizPlace_info.TEXT;
            let l_address = BizPlace_info.ADDR_NM1;
            let l_month =  moment(this.dt_month).format("MM/YYYY");
            
             report_path = "report/60/10/rpt_6010070_ACC_BOOK_ENTRY.xlsx";
             report_name = "rpt_6010070_ACC_BOOK_ENTRY" +"_"+this.user.USER_ID+".xlsx"; 

                excel = [
                    //sheet1
                    {
                    sheet: 1,
                   insertRange: [
                       { range: "A1:V4", data: { COMPANY : l_company, ADDRESS : l_address, DATE: l_month}},//header
                    ],
                    insertRows: [
                        {
                          startRow: 7,
                          proc: "AC_SEL_6010070_GRID",
                          params: [...p_param],
                          stringColumns: ["BOOK_VOUCHER_NO", "BOOK_VOUCHER_NM"],
                          subStyle: { font: { bold: true, size: 11 }, 
                                  fill: {
                                      type: 'pattern',
                                      pattern:'solid',
                                      fgColor : { argb: '79afe8'},
                                      bgColor : { argb: '79afe8'}
                                    } },
                          totalStyle: { font: { bold: true, size: 13, color: { argb: "fa0526" }  }, 
                                  fill: {
                                      type: 'pattern',
                                      pattern:'solid',
                                      fgColor : { argb: 'b5fcb5'},
                                      bgColor : { argb: 'b5fcb5'}
                                    } },
                        },
                    ],
                    },
                ];

                if (!report_path) {
                    this.showNotification(
                    "danger",
                    this.$t("please_select_report"),
                    "",
                    4000
                );
                return;
            }
           const res = await this.$axios.$get('/dso/makereport', { responseType: "blob", params:{ template:  report_path ,excel: JSON.stringify(excel)  } }  );
            if(res && res.size > 0){
                this._ExcelSaveAs(res, report_name); 
            } else {
                this.showNotification( "danger", this.$t("fail_to_export_report"), "", 4000 );
            }
            this.isProcessing = false;
        },
    }
}
</script>
