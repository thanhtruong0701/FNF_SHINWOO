<template>
<v-container fluid class="pa-0">
    <v-row no-gutters>
        <v-col cols="12">
            <!-- Search Panel -->
            <v-row align="center" justify="center">
                <v-col cols="12">
                    <v-card outlined tile>
                        <v-container fluid class="pb-0">
                            <v-row>
                                <v-col cols="12" >
                                    <div class="d-flex justify-end">
                                        <BaseButton icon_type="search" :btn_text="$t('search')" @onclick="search()" :disabled="isProcessing" />  
                                        <BaseButton icon_type="excel" :btn_text="$t('excel')" @onclick="onPrint()" :disabled="isProcessing" /> 
                                    </div>
                                </v-col>
                            </v-row>
                            <v-row dense>
                                <v-col cols="4" class="pb-0">
                                    <v-select clearable dense outlined hide-details item-value="PK" item-text="TEXT" :label="$t('company')" :items="companyList" v-model="selectedCompany" @change="changeCompany"></v-select>
                                </v-col>
                                <v-col cols="4" class="pb-2">
                                    <v-text-field outlined dense hide-details readonly :placeholder="$t('doubleclick_to_get_data')" @dblclick="openCustDialog()" :label="$t('partner_code')" v-model="txtCust_NM">
                                        <template v-slot:append>
                                            <v-tooltip bottom>
                                                <template v-slot:activator="{ on }">
                                                    <v-icon v-on="on" :color="currentTheme" @click="openCustDialog()">mdi-window-restore</v-icon>
                                                </template>
                                                <span>{{ $t('show_partner') }}</span>
                                            </v-tooltip>
                                            <v-tooltip bottom>
                                                <template v-slot:activator="{ on }">
                                                    <v-icon v-on="on" :color="currentTheme" @click="onReset('7')">mdi-eraser</v-icon>
                                                </template>
                                                <span>{{ $t('reset') }}</span>
                                            </v-tooltip>
                                        </template>
                                    </v-text-field>
                                </v-col>
                                <v-col cols="3" class="pb-0">
                                    <v-text-field clearable dense outlined hide-details :label="$t('item_code')" v-model="txtItem"></v-text-field>
                                </v-col>
                                <!-- <v-col cols="1">
                                    <v-btn icon tile :color="currentTheme" :disabled="isProcessing" @click="search">
                                        <v-icon>mdi-magnify</v-icon>
                                    </v-btn>
                                    <v-tooltip bottom>
                                        <template v-slot:activator="{ on }">
                                            <v-btn icon tile v-on="on" :color="currentTheme" :disabled="isProcessing" @click="onPrint">
                                                <v-icon>mdi-file-excel</v-icon>
                                            </v-btn>
                                        </template>
                                        <span>{{ $t("print_report") }}</span>
                                    </v-tooltip>
                                </v-col> -->
                            </v-row>
                            <v-row dense>
                                <v-col cols="4" class="pb-2">
                                    <v-row dense>
                                        <v-col md="4" class="pb-0">
                                            <v-select outlined clearable dense hide-details item-value="CODE" item-text="NAME" :label="$t('')" :items="dateTypeList" v-model="lstDateType" @change="changeCompany"></v-select>
                                        </v-col>
                                        <v-col md="4" class="pb-0">
                                            <date-picker outlined type="date" @returnValue="Month_fr = $event" :defaultType="'startOfMonth'"></date-picker>
                                        </v-col> 
                                        <v-col md="4" class="pb-0">
                                            <date-picker outlined type="date" @returnValue="Month_to = $event"></date-picker>
                                        </v-col>   
                                    </v-row> 
                                </v-col>
                                <v-col cols="4" class="pb-2">
                                    <v-text-field outlined dense hide-details readonly :placeholder="$t('doubleclick_to_get_data')" @dblclick="openAccountDialog()" :label="$t('account_cd')" v-model="txtAccount_NM">
                                        <template v-slot:append>
                                            <v-tooltip bottom>
                                                <template v-slot:activator="{ on }">
                                                    <v-icon v-on="on" :color="currentTheme" @click="openAccountDialog()">mdi-window-restore</v-icon>
                                                </template>
                                                <span>{{ $t('show_account') }}</span>
                                            </v-tooltip>
                                            <v-tooltip bottom>
                                                <template v-slot:activator="{ on }">
                                                    <v-icon v-on="on" :color="currentTheme" @click="onReset('5')">mdi-eraser</v-icon>
                                                </template>
                                                <span>{{ $t('reset') }}</span>
                                            </v-tooltip>
                                        </template>
                                    </v-text-field>
                                </v-col>
                                <v-col cols="2">
                                    <v-text-field outlined clearable dense hide-details :label="$t('slip_no')" v-model="txtSlipNo"></v-text-field>
                                </v-col>
                                <v-col cols="2">
                                    <div class="error--text font-weight-bold">{{ $t('total_rows') }}: {{ totalRows }}</div>
                                </v-col>
                            </v-row>
                            <v-row dense>
                                <v-col cols="2" class="pb-0">
                                    <BaseSelect outlined :label="$t('biz_place')" v-model="lstBizPlace" :lstData="bizPlaceList" item-value="PK" item-text="TEXT" />
                                </v-col>
                                <v-col cols="2" class="pb-0">
                                    <v-select outlined clearable dense hide-details item-value="CODE" item-text="NAME" :label="$t('type')" :items="typeList" v-model="lstType" @change="search" disabled></v-select>
                                </v-col>
                                <v-col cols="4" class="pb-2">
                                    <v-text-field outlined dense hide-details readonly :placeholder="$t('doubleclick_to_get_data')" @dblclick="openPLDialog()" :label="$t('pl_cost_cd')" v-model="txtPL_NM">
                                        <template v-slot:append>
                                            <v-tooltip bottom>
                                                <template v-slot:activator="{ on }">
                                                    <v-icon v-on="on" :color="currentTheme" @click="openPLDialog()">mdi-window-restore</v-icon>
                                                </template>
                                                <span>{{ $t('show_PlCost') }}</span>
                                            </v-tooltip>
                                            <v-tooltip bottom>
                                                <template v-slot:activator="{ on }">
                                                    <v-icon v-on="on" :color="currentTheme" @click="onReset('6')">mdi-eraser</v-icon>
                                                </template>
                                                <span>{{ $t('reset') }}</span>
                                            </v-tooltip>
                                        </template>
                                    </v-text-field>
                                </v-col>
                                <v-col cols="3" class="pb-0">
                                    <v-text-field outlined clearable dense hide-details :label="$t('po_no')" v-model="txtPONo"></v-text-field>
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
                        <DataGridView ref="dataGrid" :header="headersPOAP" sel_procedure="AC_SEL_6050130_INQ" select_mode="Single" :filter_paras="[
                    this.selectedCompany ,
                    this.lstBizPlace,
                    this.Month_fr ,
                    this.Month_to ,
                    this.txtCust_Pk ,
                    this.txtPL_PK ,
                    this.txtAccount_PK ,
                    this.txtSlipNo ,
                    this.txtPONo ,
                    this.txtItem 
                  ]" :is_allow_paste="false" :max_height="limitHeight" @cellDblClick="onRowDblClick" :filterRow="true" />
                    </v-card>
                </v-col>
            </v-row>
        </v-col>
    </v-row>
    <partner-dialog ref="partnerDialog" @callBackData="handleReturnedPartner" />
    <account-slip-dialog ref="accountSlipDialog" :seqArray="seqArray" :currentSeq="currentSeq" />
    <alert-dialog ref="alertDialog"></alert-dialog>
    <cost-center-dialog ref="refPLCenter" :companyPK="user.TCO_COMPANY_PK" @returnData="mappingPLCenter"></cost-center-dialog>
    <account-dialog ref="accountDialog" @returnAccountInfo="getUppAccDialog"></account-dialog>
    <dynamic-dialog ref="refDynamicDialog" :companyPK="user.TCO_COMPANY_PK" :header="dynamicHeader" :listLabel="listLabel" :listData="listData" :codeLabel="codeLabel" :nameLabel="nameLabel" :dialogTitle="dialogTitle" :procedure="procedure" :moreParas="moreParas" :autoSearch="autoSearch" :multiSelectMode="multiSelectMode" @returnData="onSelectItemInfo"></dynamic-dialog>
    <partner-dialog ref="partnerDialog" @callBackData="mappingPartner"></partner-dialog>
</v-container>
</template>

<script>
import AccountDialog from "@/components/dialog/AccountDialog.vue";
import PlUnitDialog from "@/components/dialog/PlUnitDialog";
export default {
    layout: "default",
    middleware: "user",

    components: {
        DatePicker: () => import("@/components/control/DatePicker"),
        PartnerDialog: () => import("@/components/dialog/PartnerDialog"),
        AccountSlipDialog: () => import("@/components/dialog/AccountSlipDialog"),
        AlertDialog: () => import("@/components/dialog/AlertDialog"),
        DateControl: () => import("@/components/control/DateControl"),
        PlUnitDialog,
        "account-dialog": AccountDialog,
        CostCenterDialog: () => import("@/components/dialog/CostCenterDialog"),
        DynamicDialog: () => import("@/components/dialog/DynamicDialog"),
    },

    data: () => ({
        companyList: [],
        selectedCompany: '',
        voucherTypeList: [],
        selectedVoucherType: '',
        seq: '',
        partnerPK: '',
        partner: '',
        dateFrom: '',
        dateTo: '',
        voucherNo: '',
        rbStatusList: [],
        selectedStatus: '2',
        reportLocationList: [],
        selectedReportLocation: '',
        rpPerson: '',
        description: '',
        descriptionLocal: '',
        languageList: [],
        selectedLang: '',
        depositNoList: [],
        selectedDepositNo: '',
        reportList: [],
        selectedReport: '',
        Month_fr: "",
        Month_to: "",
        dtMonth: "",
        dataListChecking: [],
        seqArray: [],
        currentSeq: null,
        lstWareHouseType: "",
        bizPlaceList   : [],
        lstBizPlace    : "",
        typeList: [],
        lstType: "",
        inOutTypeList: [],
        txtCust_CD: "",
        txtCust_NM: "",
        showGridMaster: false,
        myIcon: 'mdi-arrow-down-bold-box-outline',
        selectedItemKeys: [],
        selectList: [],

        lstPL_DC: "",
        pL_DCList: [{
                CODE: "",
                NAME: "ALL"
            },
            {
                CODE: "1",
                NAME: "Debit"
            },
            {
                CODE: "2",
                NAME: "Credit"
            }
        ],
        txtAccount_PK: "",
        txtAccount_CD: "",
        txtAccount_NM: "",
        txtPL_PK: "",
        txtPL_CD: "",
        txtPL_NM: "",
        tab_control: 0,
        txtCust_Pk: "",
        dataListIN: [],
        dataListOUT: [],
        dataListBAL: [],
        dialogTitle: "",
        listData: [],
        listLabel: "",
        codeLabel: "",
        nameLabel: "",
        procedure: "",
        moreParas: null,
        autoSearch: false,
        dynamicHeader: [],
        multiSelectMode: true,
        txtItem: "",
        txtSlipNo: "",
        txtPONo: "",
        totalRows: "0",
        dateTypeList: [{
                CODE: "1",
                NAME: "Takein"
            },
            {
                CODE: "2",
                NAME: "AP Other"
            },
            {
                CODE: "3",
                NAME: "AP"
            }
        ],
        lstDateType: "1",
        selectedRowKeysCheck: [],

    }),

    created() {
        this.getListCodes()
    },
    watch:
    {
        selectedCompany(val)
        {
            if(val)
            {
                this.getBiz_place();
            }
        }
    },
    computed: {
        user() {
            return this.$store.getters["auth/user"]
        },
        limitHeight() {
            if (this.$vuetify.breakpoint.lgAndUp) {
                return this.formContainerHeight - 220
            } else if (this.$vuetify.breakpoint.mdAndDown && !this.$vuetify.breakpoint.xsOnly) {
                return this.formContainerHeight - 400
            } else {
                return
            }
        },
        headersPOAP() {
            const self = this;
            return [{
                    dataField: "SLIP_NO",
                    caption: this.$t("slip_no"),
                    width: "100"
                },
                {
                    dataField: "REF_NO",
                    caption: this.$t("po_no"),
                    width: "100"
                },
                {
                    dataField: "IN_DATE",
                    caption: this.$t("takein_date"),
                    cssClass: "cell-align-center",
                    dataType: "date",
                    width: "100"
                },
                {
                    dataField: "ITEM_CODE",
                    caption: this.$t("item_code"),
                    width: "80"
                },
                {
                    dataField: "ITEM_NAME",
                    caption: this.$t("item_name"),
                    width: "200"
                },
                {
                    dataField: "INV_ITEM_UOM",
                    caption: this.$t("uom"),
                    cssClass: "cell-align-center",
                    width: "100"
                },
                {
                    dataField: "INPUT_QTY",
                    caption: this.$t("stockin_qty"),
                    dataType: 'number',
                    formatFloat: 2,
                    summaryType: 'sum',
                },
                {
                    dataField: "ITEM_AMOUNT",
                    caption: this.$t("item_amount"),
                    dataType: 'number',
                    formatFloat: 0,
                    summaryType: 'sum',
                },
                {
                    dataField: "AP_QTY",
                    caption: this.$t("ap_qty"),
                    dataType: 'number',
                    formatFloat: 2
                },
                {
                    dataField: "VOUCHERNO",
                    caption: this.$t("voucherno"),
                    width: "100"
                },
                {
                    dataField: "PARTNER_ID",
                    caption: this.$t("partner_id"),
                    width: "100"
                },
                {
                    dataField: "PARTNER_NAME",
                    caption: this.$t("partner_name"),
                    width: "200"
                },
                {
                    dataField: "CREATE_BY",
                    caption: this.$t("crt_by"),
                    width: "100"
                },
            ]
        }
    },
    mounted() {
        this.selectedCompany = this.user.TCO_COMPANY_PK;
    },
    methods: {
        async getListCodes() {
            const dso_company_list = {
                type: 'list',
                selpro: 'SYS_SEL_LIST_COMPANY',
                para: [this.user.PK]
            }
            this.companyList = await this._dsoCall(dso_company_list, 'select', false)
            this.selectedCompany = this.companyList[0].PK

            const parentCodes = ["EACAB001"]
            const results = await this._getCommonCode(parentCodes, "")
            if (results.length) {
                this.typeList = results[0]
                this.lstType = 'AL';
            }
        },
        async changeCompany() {
            const dso_companyL_list = {
                type: 'list',
                selpro: 'AC_LST_6080020_COMPANY',
                para: [this.selectedCompany, this.lstWareHouseType]
            }
            this.typeList = await this._dsoCall(dso_companyL_list, 'select', false)
            this.lstType = 'ALL';
        },
        handleReturnedPartner(data) {
            this.partnerPK = data.PK
            this.partner = `${data.PARTNER_ID} - ${data.PARTNER_NAME}`
        },
        async search() {
            this.$refs.dataGrid.loadData();
            setTimeout(() => {
                this.$nextTick(() => {
                    this.totalRows = this.$refs.dataGrid.getDataSource().length;
                });
            }, 1000);
        },
        onRowDblClick({
            rowType,
            data
        }) {
            /* if(rowType === "data") {
                this.currentSeq = data.SEQ
                this.seqArray = this. dataListChecking.map(x => x.SEQ)
                this.$refs.accountSlipDialog.dialogIsShow = true
              }*/
        },
        openPLDialog() {
            this.$refs.refPLCenter.dialogIsShow = true;
        },
        openAccountDialog() {
            this.$refs.accountDialog.dialogIsShow = true;
        },
        async openCustDialog() {
            this.$refs.partnerDialog.dialogIsShow = true;
        },
        onReset(obj) {
            switch (obj) {
                case "1":
                    break;

                case "2":
                    break;

                case "3":
                    break;

                case "4":
                    break;
                case "5":
                    this.txtAccount_PK = "";
                    this.txtAccount_CD = "";
                    this.txtAccount_NM = "";
                    break;
                case "6":
                    this.txtPL_PK = "";
                    this.txtPL_CD = "";
                    this.txtPL_NM = "";
                    break;
                case "7":
                    this.txtCust_CD = "";
                    this.txtCust_NM = "";
                    this.txtCust_Pk = "";
                    break;
            }
        },
        getUppAccDialog(item) {
            if (item) {
                this.txtAccount_CD = item.AC_CD;
                this.txtAccount_PK = item.PK;
                this.txtAccount_NM = item.AC_CD + ' - ' + item.AC_NM;
            }
        },
        mappingPLCenter(item) {
            if (item) {
                this.txtPL_PK = item.PK;
                this.txtPL_CD = item.CODE;
                this.txtPL_NM = item.CODE + ' - ' + item.NAME;
            }
        },
        selectionChanged({
            data
        }) {
            this.selectList = data;
        },
        BuildDynamicHeader(p_table_nm) {
            let header = [];
            if (p_table_nm == "TLG_IT_ITEM") {
                header = [{
                        dataField: "ITEM_CODE",
                        caption: this.codeLabel,
                    },
                    {
                        dataField: "ITEM_NAME",
                        caption: this.nameLabel,
                    },
                    {
                        dataField: "UOM",
                        caption: this.$t("uom"),
                    },
                    {
                        dataField: "ITEMGRP_NAME",
                        caption: this.$t("item_grp"),
                    },
                    {
                        dataField: "DESCRIPTION",
                        caption: this.$t("description"),
                    }

                ];
                return header;
            }
        },
        mappingPartner(item) {
            if (item.PK !== undefined || item.PK !== "") {
                this.txtCust_CD = item.PARTNER_ID;
                this.txtCust_NM = item.PARTNER_ID + ' - ' + item.PARTNER_NAME;
                this.txtCust_Pk = item.PK;
            }
        },
        onSelectItemInfo(item) {
            if (item.length == 1) {
                this.$refs.grdItemInfo_N.setCellSelected("TCO_ITEM_PK", item[0].PK)
                this.$refs.grdItemInfo_N.setCellSelected("ITEM_CODE", item[0].ITEM_CODE)
                this.$refs.grdItemInfo_N.setCellSelected("ITEM_NAME", item[0].ITEM_NAME)
                this.$refs.grdItemInfo_N.setCellSelected("ATTRIBUTE2", item[0].ITEM_NAME)
                this.$refs.grdItemInfo_N.setCellSelected("WH_NAME", item[0].WH_NAME)
                this.$refs.grdItemInfo_N.setCellSelected("TIN_WAREHOUSE_PK", item[0].TLG_IN_STORAGE_PK)
                this.$refs.grdItemInfo_N.setCellSelected("ITEM_UOM", item[0].UOM)
            }
        },
        onSelectionChanged({
            selectedRowKeys
        }) {
            console.log(selectedRowKeys);
            this.selectedRowKeysCheck = selectedRowKeys;
        },
        async getBiz_place()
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
        async onPrint() {
            const cbo_ReportExcel = await this._getCommonCode('ACRPT01', this.selectedCompany);
            var company_info = this.companyList.find(x => x.PK == this.selectedCompany);
            var report_info = cbo_ReportExcel.find(x => x.CODE == "6050130");
            if (report_info.VAL1 == "" || report_info.VAL1 == "null" || report_info.VAL1 == null || report_info.VAL1 == undefined) {
                var MSG_ERR = "PLS_REGISTER_REPORT_ID_WITH_COMONCODE_" + "ACRPT01";
                this.$refs.alertDialog.showAlert("error", "Error", MSG_ERR);
                return;
            }
            var param = [{
                P_RPT_ID: report_info.VAL1,
                P_RPT_URL: report_info.VAL2,
                P_RPT_FILE: report_info.VAL3,
                P_COMP_ID: company_info.PARTNER_ID,
                P_COMP_NM: company_info.TEXT,
                P_COMP_TAX: company_info.TAX_CODE,
                P_COMP_ADD: company_info.ADDR1,
                P_COMPANY: this.selectedCompany,
                P_TCO_BUSPLACE_PK: this.lstBizPlace,
                P_FR_MONTH: this.Month_fr,
                P_TO_MONTH: this.Month_to,
                P_PARTNER_PK: this.txtCust_Pk,
                P_PL_PK: this.txtPL_PK,
                P_ACC_PK: this.txtAccount_PK,
                P_SLIP_NO: this.txtSlipNo,
                P_PO_NO: this.txtPONo,
                P_ITEM_CODE: this.txtItem
            }];
            var file_nm = report_info.VAL1 + "_" + report_info.VAL3 + "_" + this.user.USER_ID + ".xlsx";
            var url_path = "/report/" + report_info.VAL1 + "/" + report_info.VAL3;

            try {
                const result = await this.$axios.$get(url_path, {
                    responseType: "blob",
                    params: {
                        para: param
                    }
                });
                if (result) {

                    this._ExcelSaveAs(result, file_nm);
                } else {
                    this.showNotification("danger", this.$t("fail_to_export_report"), "", 4000);
                }
            } catch (e) {
                this.showNotification("danger", e.message, "", 4000);
            }
        },
    }
}
</script>
