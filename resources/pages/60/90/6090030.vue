<template>
<v-container fluid class="px-0 pt-0" v-resize="onResize">
    <v-row no-gutters class=" pl-2 pt-2">
        <v-col cols="12">
            <v-card>
                <v-container fluid class="pt-0">
                    <v-row dense>
                        <v-col cols="12">
                            <div class="d-flex justify-end">
                                <BaseButton icon_type="search" :btn_text="$t('search')" @onclick="onClickButton('btnOnSearch')" :disabled="isProcessing" />
                                <BaseButton icon_type="excel" :btn_text="$t('excel')" @onclick="onClickButton('btnPrint')" :disabled="isProcessing" />
                            </div>
                        </v-col>
                    </v-row>
                    <v-row dense>
                        <v-col cols="2">
                            <BaseSelect outlined :label="$t('biz_place')" v-model="lstBizPlace" :lstData="bizPlaceList" item-text="TEXT" item-value="PK" />
                        </v-col>
                        <v-col cols="2" class="pl-3">
                            <BaseSelect outlined :label="$t('biz_center')" v-model="lstBizCenter" :lstData="bizCenterList" item-text="NAME" item-value="PK" />
                        </v-col>
                        <v-col cols="1" class="pl-2">
                            <BaseDatePicker outlined v-model="month" :label="$t('month')" month default></BaseDatePicker>
                        </v-col>
                        <v-col cols="1" class="pl-2">
                            <BaseDatePicker outlined v-model="from_date" :label="$t('from_date')" start></BaseDatePicker>
                        </v-col>
                        <v-col cols="1" class="pl-4">
                            <BaseDatePicker outlined v-model="to_date" :label="$t('to_date')" end></BaseDatePicker>
                        </v-col>
                        <v-col cols="5" class="pl-4">
                            <v-row align="center" justify="space-between" no-gutters>
                                <v-col md="6">
                                    <BaseInput outlined :label="$t('customer')" v-model="txtCustomer" />
                                </v-col>
                                <v-col md="6" class="pl-4">
                                    <BaseInput outlined :label="$t('item')" v-model="txtItem" />
                                </v-col>
                            </v-row>
                        </v-col>
                        <v-col cols="12" class="font-weight-black text-p font-italic pl-5">
                            <div color="cyan darken-1">{{ status }}<br /> {{ status_1 }}<br />{{ status_2 }}</div>
                        </v-col>
                    </v-row>
                </v-container>
            </v-card>
        </v-col>
    </v-row>
    <v-row dense>
        <v-col cols="12">
            <v-row>
                <v-col cols="12">
                    <DataGridView ref="gridData" :header="[
                      {
                        dataField: 'GRP_NM',
                        caption: this.$t('group_name'),
                        allowEditing: false,
                        allowMerge: true
                      },
                      {
                        dataField: 'COMPANY_ID',
                        caption: this.$t('customer'),
                        allowEditing: false,
                        allowMerge: true
                      },
                      {
                        dataField: 'COMPANY',
                        caption: this.$t('customer_nm'),
                        allowEditing: false,
                        allowMerge: true
                      },
                      {
                        dataField: 'ITEM_CODE',
                        caption: this.$t('item_code'),
                        allowEditing: false
                      },
                      {
                        dataField: 'ITEM_NAME',
                        caption: this.$t('item_name'),
                        allowEditing: false,
                      },
                      {
                        dataField: 'QTY',
                        caption: this.$t('qty'),
                        allowEditing: false,
                        dataType: 'number',
                        formatFloat: 2,
                      },
                      {
                        dataField: 'AMT',
                        caption: this.$t('book_amt'),
                        allowEditing: false,
                        dataType: 'number',
                        formatFloat: 2,
                      },
                      {
                        dataField: 'CCY',
                        caption: this.$t('current'),
                        allowEditing: false,
                      },
                      {
                        dataField: 'EX_RATE',
                        caption: this.$t('ex_rate'),
                        allowEditing: false,
                        dataType: 'number',
                        formatFloat: 2,
                      },
                      {
                        dataField: 'TR_AMT', 
                        caption: this.$t('profit_loss'),
                        allowEditing: false,
                        dataType: 'number',
                        formatFloat: 2,
                      },
                      {
                        dataField: 'COST_AMT_BK', 
                        caption: this.$t('cost_amt_bk'),
                        allowEditing: false,
                        dataType: 'number',
                        formatFloat: 2,
                      },
                      {
                        dataField: 'PROFIT_LOSS_BK', 
                        caption: this.$t('profit_loss_bk'),
                        allowEditing: false,
                        dataType: 'number',
                        formatFloat: 2,
                      },
                      {
                        dataField: 'PROFIT_RATE', 
                        caption: this.$t('profit_rate'),
                        allowEditing: false,
                        dataType: 'number',
                        formatFloat: 2,
                      },
                      {
                        dataField: 'ORDER_TYPE', 
                        caption: this.$t('order_type'),
                        allowEditing: false
                      },
                      {
                        dataField: '', 
                        caption: this.$t(''),
                        allowEditing: false
                      }
                    ]" select_mode="Single" :auto_load="true" :max_height="this.windowHeight - 350" sel_procedure="AC_SEL_6090030" upd_procedure="" :filter_paras="[
                        this.lstBizPlace,
                        this.from_date,
                        this.to_date,
                        this.txtCustomer,
                        this.txtItem,
                        this.lstBizCenter
                    ]" :update_paras="[
                    ]" @onRowPrepared="onRowPrepared" @onSelectionChanged="selectionGrid" />
                </v-col>
            </v-row>
        </v-col>
    </v-row>
    <!-- Data Table -->
    <alert-dialog ref="alertDialog"></alert-dialog>
</v-container>
</template>

<script>
/*==================================================================== BEGIN IMPORT COMPONENT ======================================================================================*/
import ConfirmDialog from "@/components/dialog/ConfirmDialog";
import AlertDialog from "@/components/dialog/AlertDialog";
import DateControl from '@/components/control/DateControl';
import moment from "moment";
/*==================================================================== END IMPORT COMPONENT & BEGIN export default==================================================================*/

export default {
    layout: "default",
    middleware: "user",

    components: {
        ConfirmDialog,
        AlertDialog,
        DateControl,
        AccountSlipDialog: () => import("@/components/dialog/AccountSlipDialog"),
    },

    data: () => ({
        //selectedCompany: "",
        //companyList: [],
        lstBizPlace: "",
        bizPlaceList: [],
        from_date: "",
        to_date: "",
        txtCustomer: "",
        txtItem: "",

        l_data: 0,
        mst_PK: null,
        status: "*Domestic판매의 경우(CCY : VND), 검색달의 월말환율로 USD금액이 나타납니다. ",
        status_1: "*기간설정 검색시에는 검색기간 마지막달의 월말 환율로 USD금액이 나타납니다. ",
        status_2: "*Oversea판매의 경우(CCY : USD), A/R slip에서 가져온 VND와 USD 금액으로 환율을 계산해서 보여줍니다.",
        bizCenterList: [],
        lstBizCenter: '',
        month: ""

    }),
    async created() {
        //this.selectedCompany = this.user.TCO_COMPANY_PK;
        //this.getCompanyList();
        this.getCommonCode();
    },
    computed: {
        user() {
            return this.$store.getters["auth/user"];
        },
    },
    watch: {
        month(val) {
            if (val) {
                this.from_date = val + "01";
                this.to_date = val + this._maxDateOfMonth(val);
            }
        }
    },
    methods: {
        async getCommonCode() {
            //biz place
            this.bizPlaceList = [];
            const dso_bizplace_list = {
                type: 'list',
                selpro: 'SYS_SEL_BIZ_PLACE_V2',
                para: [this.user.TCO_COMPANY_PK, this.user.PK]
            }
            this.bizPlaceList = await this._dsoCall(dso_bizplace_list, 'select', false);

            this.getBizCenter();
        },
        async getBizCenter() {
            this.bizCenterList = [];
            const dso_bizcenter_list = {
                type: 'list',
                selpro: 'AC_SEL_BIZ_BY_COMPANY',
                para: [this.user.TCO_COMPANY_PK]
            }
            this.bizCenterList = await this._dsoCall(dso_bizcenter_list, 'select', false)
            if (this.bizCenterList.length > 0) {
                this.lstBizCenter = this.bizCenterList[0].PK;
            }
        },
        async onClickButton(obj) {
            switch (obj) {
                case 'btnOnSearch':
                    this.$refs.gridData.loadData();
                    break;
                case 'btnPrint':
                    this.onReport();
                    break;

            }
        },
        selectionGrid(e) {
            this.selectedRowsData = e.selectedRowsData;
            console.log(this.selectedRowsData);
        },
        onRowPrepared(e) {
            if (e.rowType == "data") { //GRP_NM, COMPANY_ID, COMPANY
                if (e.data.COMPANY_ID != null && e.data.COMPANY == null && e.data.GRP_NM != null) {
                    e.rowElement.style.backgroundColor = "#A2D2FF";
                }
                if (e.data.COMPANY_ID == null && e.data.COMPANY == null && e.data.GRP_NM != null) {
                    e.rowElement.style.backgroundColor = "#A2D2FF";
                }
                if (e.data.COMPANY_ID == null && e.data.COMPANY == null && e.data.GRP_NM == null) {
                    e.rowElement.style.backgroundColor = "#C5F7D9";
                }

            }
        },
        /* REPORT EXCEL*/
        async onReport() {
            let p_param = [this.lstBizPlace, this.from_date, this.to_date, this.txtCustomer, this.txtItem, this.lstBizCenter];
            let report_path = "";
            let report_name = "";
            let excel = [];
            var BizPlace_info = this.bizPlaceList.find(x => x.PK == this.lstBizPlace);
            let l_company = BizPlace_info.TEXT;
            let l_date = "From : " + moment(this.from_date).format("DD/MM/YYYY") + " ~ " + moment(this.to_date).format("DD/MM/YYYY");

            report_path = "report/60/90/rpt_6090030_Sale_Summary.xlsx";
            report_name = "rpt_6090030_Sale_Summary" + "_" + this.user.USER_ID + ".xlsx";

            excel = [
                //sheet1
                {
                    sheet: 1,
                    insertRange: [{
                            range: "A1:V4",
                            data: {
                                COMPANY: l_company,
                                DATE: l_date
                            }
                        }, //header
                    ],
                    insertRows: [{
                        startRow: 8,
                        proc: "AC_RPT_6090030",
                        params: [...p_param],
                        stringColumns: ["GRP_NM", "COMPANY"],
                        subStyle: {
                            font: {
                                bold: true,
                                size: 11
                            },
                            fill: {
                                type: 'pattern',
                                pattern: 'solid',
                                fgColor: {
                                    argb: 'b5fcb5'
                                },
                                bgColor: {
                                    argb: 'b5fcb5'
                                }
                            }
                        },
                        totalStyle: {
                            font: {
                                bold: true,
                                size: 12
                            },
                            fill: {
                                type: 'pattern',
                                pattern: 'solid',
                                fgColor: {
                                    argb: 'f7e665'
                                },
                                bgColor: {
                                    argb: 'f7e665'
                                }
                            }
                        },
                    }, ],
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
            const res = await this.$axios.$get('/dso/makereport', {
                responseType: "blob",
                params: {
                    template: report_path,
                    excel: JSON.stringify(excel)
                }
            });
            if (res && res.size > 0) {
                this._ExcelSaveAs(res, report_name);
            } else {
                this.showNotification("danger", this.$t("fail_to_export_report"), "", 4000);
            }
            this.isProcessing = false;
        },
        // async getCompanyList() {
        //   const dso = {
        //     type: "list",
        //     selpro: "SYS_SEL_LIST_COMPANY",
        //     para: [this.user.PK]
        //   };
        //   const result = await this._dsoCall(dso, "select", false);
        //   if (result) {
        //     this.companyList = result;
        //   } else {
        //     this.companyList = [];
        //   }
        // }
    }
};
</script>
