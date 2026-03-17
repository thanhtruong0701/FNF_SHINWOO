<template>
<v-container fluid class="pa-0"  v-resize="onResize">
    <v-row dense class="pa-1">
        <v-col cols="12">
            <!-- Search Panel -->
            <v-card>
                <v-row dense>
                    <v-col cols="12">
                        <div class="d-flex justify-end">
                            <BaseButton icon_type="search" :btn_text="$t('search')" @onclick="search()" :disabled="isProcessing" />
                            <BaseButton icon_type="excel" :btn_text="$t('excel')" @onclick="onPrint()" :disabled="isProcessing" />
                            <BaseButton icon_type="process" :btn_text="$t('make_adjust_slip')" :disabled="isProcessing" @onclick="onMakeSlip()" />
                            <BaseButton icon_type="cancel" :btn_text="$t('cancel_slip')" :disabled="isProcessing" @onclick="onCancelSlip()" />
                        </div>
                    </v-col>
                </v-row>
                <v-row dense class="pl-1">
                    <v-col cols="2">
                        <BaseSelect :label="$t('company')" v-model="selectedCompany" :lstData="companyList" item-text="TEXT" item-value="PK" />
                    </v-col>
                    <v-col cols="2" v-show="false">
                        <BaseSelect :label="$t('biz_place')" v-model="lstBizPlace" :lstData="bizPlaceList" item-text="TEXT" item-value="PK" />
                    </v-col>
                    <v-col cols="1">
                        <BaseSelect :label="$t('type')" v-model="lstType" :lstData="typeList" item-text="CODE" item-value="NAME" :text_all="$t('all')" disabled />
                    </v-col>
                    <v-col cols="1">
                        <BaseInput :label="$t('po_no')" v-model="txtPONo" />
                    </v-col>
                    <v-col cols="2">
                        <BaseInput :label="$t('slip_no')" v-model="txtSlipNo" />
                    </v-col>
                    <v-col cols="2">
                        <BaseInput :label="$t('item_code')" v-model="txtItem" />
                    </v-col>
                    <v-col cols="2">
                        <BaseInput ref="txtCust_CD" :label="$t('partner')" v-model="txtCust_CD" @dblClick="openCustDialog('S')" readonly>
                            <template v-slot:append>
                                <v-tooltip bottom>
                                    <template v-slot:activator="{ on }">
                                        <v-icon v-on="on" :color="currentTheme" @click="openCustDialog('S')">mdi-window-restore</v-icon>
                                    </template>
                                </v-tooltip>
                                <v-tooltip bottom>
                                    <template v-slot:activator="{ on }">
                                        <v-icon v-on="on" :color="currentTheme" @click="txtCust_Pk='',txtCust_NM='',txtCust_CD=''">mdi-eraser</v-icon>
                                    </template>
                                </v-tooltip>
                            </template>
                        </BaseInput>
                    </v-col>
                    <v-col cols="2">
                        <div class="error--text font-weight-bold">{{ $t('total_rows') }}: {{ totalRows }}</div>
                    </v-col>

                </v-row>
                <v-row dense class="pl-1">
                    <v-col cols="5">
                        <GwRadioGroup slot="8" row :items="dateTypeList" v-model="lstDateType" />
                    </v-col>
                    <v-col cols="1">
                        <BaseDatePicker :label="$t('from_date')" v-model="Month_fr" start></BaseDatePicker>
                    </v-col>
                    <v-col cols="1">
                        <BaseDatePicker :label="$t('to_date')" v-model="Month_to" default></BaseDatePicker>
                    </v-col>
                    <v-col cols="2">
                        <BaseInput :label="$t('account_cd')" v-model="txtAccount_CD" @dblClick="openAccountDialog('S')" readonly>
                            <template v-slot:append>
                                <v-tooltip bottom>
                                    <template v-slot:activator="{ on }">
                                        <v-icon v-on="on" :color="currentTheme" @click="openAccountDialog('S')">mdi-window-restore</v-icon>
                                    </template>
                                </v-tooltip>
                                <v-tooltip bottom>
                                    <template v-slot:activator="{ on }">
                                        <v-icon v-on="on" :color="currentTheme" @click="txtAccount_PK='',txtAccount_CD='',txtAccount_NM=''">mdi-eraser</v-icon>
                                    </template>
                                </v-tooltip>
                            </template>
                        </BaseInput>
                    </v-col>
                    <v-col cols="2">
                        <BaseInput :label="$t('pl_cost_cd')" v-model="txtPL_CD" @dblClick="openPLDialog('S')" readonly>
                            <template v-slot:append>
                                <v-tooltip bottom>
                                    <template v-slot:activator="{ on }">
                                        <v-icon v-on="on" :color="currentTheme" @click="openPLDialog('S')">mdi-window-restore</v-icon>
                                    </template>
                                </v-tooltip>
                                <v-tooltip bottom>
                                    <template v-slot:activator="{ on }">
                                        <v-icon v-on="on" :color="currentTheme" @click="txtPL_PK='',txtPL_CD='',txtPL_NM=''">mdi-eraser</v-icon>
                                    </template>
                                </v-tooltip>
                            </template>
                        </BaseInput>
                    </v-col>
                </v-row>
            </v-card>
        </v-col>
    </v-row>
    <!-- Data Table -->
    <v-row dense>
        <v-col cols="12" class="py-0 pa-1">
            <v-card outlined tile v-resize="onResize">
                <DataGridView ref="dataGridChecking" :max_height="limitHeight" :header="headersChecking" select_mode="Multiple" sel_procedure="AC_SEL_6050125" :filter_paras="_formatNullValuesToEmpty([this.selectedCompany, this.lstBizPlace, this.lstDateType, this.Month_fr, this.Month_to, this.txtCust_Pk, this.txtPL_PK, this.txtAccount_PK, this.txtSlipNo, this.txtPONo, this.txtItem])" @onSelectionChanged="onSelectionChanged" />

                <!-- <DxDataGrid column-resizing-mode="widget" ref="dataGridChecking" 
                :allow-column-resizing="true" :cache-enabled="true" 
                :column-auto-width="$vuetify.breakpoint.smAndDown" 
                :columns="headersChecking" :data-source="dataListChecking" 
                :height="limitHeight" :loadPanel="{ enabled: true, text: $t('is_loading') }" 
                :no-data-text="$t('no_data')" :onRowDblClick="onRowDblClick" 
                :paging="{ pageSize:  dataListChecking.length }" 
                :selection="{ mode: 'single',showCheckBoxesMode: 'none' }" 
                :onSelectionChanged="onSelectionChanged" 
                :show-borders="true" :show-column-lines="true" 
                :show-row-lines="true">
                    <DxEditing mode="cell" start-edit-action="dblClick" :allow-updating="true" />
                    <DxSelection mode="multiple" v-if="multiSelectMode" />
                    <DxSelection mode="single" v-if="!multiSelectMode" />
                </DxDataGrid> -->
            </v-card>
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
        bizPlaceList: [],
        lstBizPlace: "",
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
        lstDateType: "4",
        selectedRowKeysCheck: [],

    }),

    created() {
        this.getListCodes()
    },
    /*############### watch ######################*/
    watch: {
        selectedCompany(val) {
            if (val) {
                this.changeCompany();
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
        headersChecking() {
            const self = this;
            return [{
                    dataField: "PROCESS_TYPE",
                    caption: this.$t("process_type"),
                    width: "0",
                    fixed: true
                },
                {
                    dataField: "PK",
                    caption: this.$t("pk"),
                    width: "0"
                },
                {
                    dataField: "TCO_COMPANY_PK",
                    caption: this.$t("tco_company_pk"),
                    width: "0"
                },
                {
                    dataField: "TLG_ST_INCOME_D_PK",
                    caption: this.$t("tlg_st_income_d_pk"),
                    width: "0"
                },
                {
                    dataField: "ROWNUMER",
                    caption: this.$t("rownumer"),
                    cssClass: "cell-align-right",
                    width: "0"
                },
                {
                    dataField: "TCO_BUSPARTNER_PK",
                    caption: this.$t("tco_buspartner_pk"),
                    width: "0"
                },
                {
                    dataField: "PARTNER_ID",
                    caption: this.$t("partner_id"),
                    width: "100",
                    fixed: true
                },
                {
                    dataField: "PARTNER_NAME",
                    caption: this.$t("partner_name"),
                    width: "200",
                    fixed: true
                },
                {
                    dataField: "REF_NO",
                    caption: this.$t("ref_no"),
                    width: "100",
                    fixed: true
                },
                {
                    dataField: "SLIP_NO",
                    caption: this.$t("slip_no"),
                    width: "100",
                    fixed: true
                },
                {
                    dataField: "IN_DATE",
                    caption: this.$t("in_date"),
                    cssClass: "cell-align-center",
                    format: this.curLang.DATE_FORMAT,
                    dataType: "date",
                    width: "100",
                    fixed: true
                },
                {
                    dataField: "INCOME_ITEM_PK",
                    caption: this.$t("income_item_pk"),
                    width: "0",
                    fixed: true
                },
                {
                    dataField: "ITEM_CODE",
                    caption: this.$t("item_code"),
                    width: "80",
                    fixed: true
                },
                {
                    dataField: "ITEM_NAME",
                    caption: this.$t("item_name"),
                    width: "200",
                    fixed: true
                },
                {
                    dataField: "UOM",
                    caption: this.$t("uom"),
                    cssClass: "cell-align-center",
                    width: "100"
                },
                {
                    dataField: "IN_QTY",
                    caption: this.$t("in_qty"),
                    dataType: "number",
                    formatFloat: 0,
                    summaryType: "sum",
                    width: "100"
                },
                {
                    dataField: "TOTAL_AMOUNT",
                    caption: this.$t("total_amount"),
                    dataType: "number",
                    formatFloat: 0,
                    summaryType: "sum",
                    width: "100"
                },
                {
                    dataField: "PO_AAP_GAP",
                    caption: this.$t("po_aap_gap"),
                    dataType: "number",
                    formatFloat: 0,
                    summaryType: "sum",
                    width: "100"
                },
                {
                    dataField: "AAP_AP_GAP",
                    caption: this.$t("aap_ap_gap"),
                    dataType: "number",
                    formatFloat: 0,
                    summaryType: "sum",
                    width: "100"
                },
                {
                    dataField: "TRANS_AMT",
                    caption: this.$t("adjust"),
                    dataType: "number",
                    formatFloat: 0,
                    summaryType: "sum",
                    width: "100"
                },
                {
                    dataField: "ADJUST_SLIP",
                    caption: this.$t("adjust_slip"),
                    cssClass: "cell-align-center",
                    width: "80"
                },
                {
                    dataField: "REASON",
                    caption: this.$t("reason"),
                    width: "100"
                },
                {
                    dataField: "APP_QTY",
                    caption: this.$t("app_qty"),
                    dataType: "number",
                    formatFloat: 0,
                    summaryType: "sum",
                    width: "100"
                },
                {
                    dataField: "AAP_TRFAMT",
                    caption: this.$t("aap_trfamt"),
                    dataType: "number",
                    formatFloat: 2,
                    summaryType: "sum",
                    width: "100"
                },
                {
                    dataField: "TAC_CRDAD_OTHER_PK",
                    caption: this.$t("tac_crdad_other_pk"),
                    width: "0"
                },
                {
                    dataField: "APP_VOUCHERNO",
                    caption: this.$t("app_voucherno"),
                    width: "100"
                },
                {
                    dataField: "APP_TR_DATE",
                    caption: this.$t("app_tr_date"),
                    cssClass: "cell-align-center",
                    format: this.curLang.DATE_FORMAT,
                    dataType: "date",
                    width: "100"
                },
                {
                    dataField: "APP_DEBIT_PK",
                    caption: this.$t("app_debit_pk"),
                    width: "0"
                },
                {
                    dataField: "APP_DEBIT",
                    caption: this.$t("app_debit"),
                    cssClass: "cell-align-center",
                    width: "100"
                },
                {
                    dataField: "APP_CREDIT_PK",
                    caption: this.$t("app_credit_pk"),
                    width: "0"
                },
                {
                    dataField: "APP_CREDIT",
                    caption: this.$t("app_credit"),
                    cssClass: "cell-align-center",
                    width: "100"
                },
                {
                    dataField: "AP_QTY",
                    caption: this.$t("ap_qty"),
                    dataType: "number",
                    formatFloat: 0,
                    summaryType: "sum",
                    width: "100"
                },
                {
                    dataField: "AP_TRFAMT",
                    caption: this.$t("ap_trfamt"),
                    dataType: "number",
                    formatFloat: 2,
                    summaryType: "sum",
                    width: "100"
                },
                {
                    dataField: "VOUCHERNO",
                    caption: this.$t("voucherno"),
                    width: "100"
                },
                {
                    dataField: "TR_DATE",
                    caption: this.$t("tr_date"),
                    cssClass: "cell-align-center",
                    format: this.curLang.DATE_FORMAT,
                    dataType: "date",
                    width: "100"
                },
                {
                    dataField: "DEBIT_PK",
                    caption: this.$t("debit_pk"),
                    width: "0"
                },
                {
                    dataField: "DEBIT",
                    caption: this.$t("debit"),
                    cssClass: "cell-align-center",
                    width: "100"
                },
                {
                    dataField: "CREDIT_PK",
                    caption: this.$t("credit_pk"),
                    width: "0"
                },
                {
                    dataField: "CREDIT",
                    caption: this.$t("credit"),
                    width: "100"
                },
                {
                    dataField: "CRT_BY",
                    caption: this.$t("crt_by"),
                    width: "100"
                },
                {
                    dataField: "REMARK",
                    caption: this.$t("remark"),
                    width: "100"
                },
            ]
        },
        dateTypeList() {
            return [{
                    value: "4",
                    text: this.$t("settlement")
                }, {
                    value: "1",
                    text: this.$t("occurrence")
                },
                {
                    value: "2",
                    text: this.$t("ap_other")
                },
                {
                    value: "3",
                    text: this.$t("ap")
                }
            ];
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
            const results = await this._getCommonCode2(parentCodes, this.user.TCO_COMPANY_PK)
            if (results.length) {
                this.typeList = results[0]
                this.lstType = 'AL';
            }

            // this.dateTypeList = await this._getCommonCode("ACAAP02", this.selectedCompany)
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
            // const param = this._formatNullValuesToEmpty([this.selectedCompany, this.lstBizPlace, this.lstDateType, this.Month_fr, this.Month_to, this.txtCust_Pk, this.txtPL_PK, this.txtAccount_PK, this.txtSlipNo, this.txtPONo, this.txtItem]);
            // const dso = {
            //     type: "grid",
            //     selpro: "AC_SEL_6050125",
            //     para: param
            // };
            // const result = await this._dsoCall(dso, "select", false);
            // this.dataListChecking = result ? result : [];
            // this.totalRows = result.length;
            // this.$refs.dataGridChecking.instance.clearSelection();
            this.$refs.dataGridChecking.loadData();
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
        openPLDialog(obj) {
            switch (obj) {
                case "S":
                    this.$refs.refPLCenter.dialogIsShow = true
                    break;
            }
        },
        onFill(obj) {

            if (this.selectList.length == 0) {
                this.showNotification("warning", this.$t("you_select_a_row"), "");
                return;
            } else {
                let code = this.tab_control;
                switch (obj) {
                    case "1":
                        switch (code) {
                            case 0:
                                const userIdx = this.dataListChecking.findIndex(x => x.PK === this.selectList.PK);
                                if (userIdx > -1) {
                                    if (this.dataListChecking[userIdx]._rowstatus !== "i") {
                                        this.dataListChecking[userIdx]._rowstatus = "u";
                                    }
                                }
                                break;
                            case 1:
                                const userIdx1 = this.dataListBAL.findIndex(x => x.PK === this.selectList.PK);
                                if (userIdx1 > -1) {
                                    if (this.dataListBAL[userIdx1]._rowstatus !== "i") {
                                        this.dataListBAL[userIdx1]._rowstatus = "u";
                                    }
                                }
                                break;

                        }
                        break;
                    case "2":
                        switch (code) {
                            case 0:
                                const userIdx = this.dataListChecking.findIndex(x => x.PK === this.selectList.PK);
                                if (userIdx > -1) {
                                    if (this.dataListChecking[userIdx]._rowstatus !== "i") {
                                        this.dataListChecking[userIdx]._rowstatus = "u";
                                    }
                                }
                                break;
                            case 1:
                                const userIdx1 = this.dataListBAL.findIndex(x => x.PK === this.selectList.PK);
                                if (userIdx1 > -1) {
                                    if (this.dataListBAL[userIdx1]._rowstatus !== "i") {
                                        this.dataListBAL[userIdx1]._rowstatus = "u";
                                    }
                                }
                                break;
                        }
                        break;
                    case "3":
                        console.log(this.selectList);
                        switch (code) {
                            case 0:
                                const userIdx = this.dataListChecking.findIndex(x => x.PK === this.selectList.PK);
                                if (userIdx > -1) {
                                    if (this.dataListChecking[userIdx]._rowstatus !== "i") {
                                        this.dataListChecking[userIdx]._rowstatus = "u";
                                    }
                                }
                                break;
                            case 1:
                                const userIdx1 = this.dataListBAL.findIndex(x => x.PK === this.selectList.PK);
                                if (userIdx1 > -1) {
                                    if (this.dataListBAL[userIdx1]._rowstatus !== "i") {
                                        this.dataListBAL[userIdx1]._rowstatus = "u";
                                    }
                                }
                                break;

                        }
                        break;
                    case "4":
                        switch (code) {
                            case 0:
                                const userIdx = this.dataListChecking.findIndex(x => x.PK === this.selectList.PK);
                                if (userIdx > -1) {
                                    if (this.dataListChecking[userIdx]._rowstatus !== "i") {
                                        this.dataListChecking[userIdx]._rowstatus = "u";
                                    }
                                }
                                break;
                            case 1:
                                const userIdx1 = this.dataListBAL.findIndex(x => x.PK === this.selectList.PK);
                                if (userIdx1 > -1) {
                                    if (this.dataListBAL[userIdx1]._rowstatus !== "i") {
                                        this.dataListBAL[userIdx1]._rowstatus = "u";
                                    }
                                }
                                break;

                        }
                        break;
                    case "5":
                        if (userIdx > -1) {
                            this.dataList[userIdx].ACTIVE_YN = this.lstActiveFlag;
                            if (this.dataList[userIdx]._rowstatus !== "i") {
                                this.dataList[userIdx]._rowstatus = "u";
                            }
                        }
                        break;
                }
            }
        },
        openAccountDialog(obj) {
            switch (obj) {
                case "S":
                    this.$refs.accountDialog.dialogIsShow = true
                    break;
            }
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
                this.txtAccount_CD = item.AC_CD + ' - ' + item.AC_NM;
                this.txtAccount_PK = item.PK;
                this.txtAccount_NM = item.AC_NM;
            }
        },

        mappingPLCenter(item) {
            if (item) {
                this.txtPL_PK = item.PK;
                this.txtPL_CD = item.CODE + ' - ' + item.NAME;
                this.txtPL_NM = item.NAME;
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
                this.txtCust_CD = item.PARTNER_ID + ' - ' + item.PARTNER_NAME;
                this.txtCust_NM = item.PARTNER_NAME;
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
        onSelectionChanged(e) {
            this.selectedRowKeysCheck = e.selectedRowsData;
        },
        onCancelSlip() {
            for (let i = 0; i < this.selectedRowKeysCheck.length; i++) {
                this.selectedRowKeysCheck[i]._rowstatus = "u";
                this.selectedRowKeysCheck[i].PROCESS_TYPE = "CANCEL";

            }
            this.onSave();

        },
        onMakeSlip() {
            for (let i = 0; i < this.selectedRowKeysCheck.length; i++) {
                this.selectedRowKeysCheck[i]._rowstatus = "u";
                this.selectedRowKeysCheck[i].PROCESS_TYPE = "MAKE_SLIP";
                this.selectedRowKeysCheck[i].TRANS_AMT = this.selectedRowKeysCheck[i].AAP_AP_GAP;
                if (this.selectedRowKeysCheck[i].REASON == '' || this.selectedRowKeysCheck[i].REASON == null) {
                    this.showNotification("danger", this.$t("please_input_reason_for_adjust_slip!"), "");
                    //alert("Please input reason for adjust slip!");
                    return;
                }
            }
            this.onSave();
        },
        async onSave() {
            //this.$refs.dataGridChecking.instance.saveEditData();
            const dso = {
                type: "grid",
                selpro: "AC_SEL_6050125",
                updpro: "AC_UPD_6050125",
                para: [this.selectedCompany, this.lstBizPlace, this.lstDateType, this.Month_fr, this.Month_to, this.txtCust_Pk, this.txtPL_PK, this.txtAccount_PK, this.txtSlipNo, this.txtPONo, this.txtItem],
                elname: [
                    "_rowstatus",
                    "PROCESS_TYPE",
                    "PK",
                    "TCO_COMPANY_PK",
                    "TLG_ST_INCOME_D_PK",
                    "ROWNUMER",
                    "TCO_BUSPARTNER_PK",
                    "PARTNER_ID",
                    "PARTNER_NAME",
                    "REF_NO",
                    "SLIP_NO",
                    "IN_DATE",
                    "INCOME_ITEM_PK",
                    "ITEM_CODE",
                    "ITEM_NAME",
                    "UOM",
                    "IN_QTY",
                    "TOTAL_AMOUNT",
                    "PO_AAP_GAP",
                    "AAP_AP_GAP",
                    "TRANS_AMT",
                    "ADJUST_SLIP",
                    "REASON",
                    "APP_QTY",
                    "AAP_TRFAMT",
                    "TAC_CRDAD_OTHER_PK",
                    "APP_VOUCHERNO",
                    "APP_TR_DATE",
                    "APP_DEBIT_PK",
                    "APP_DEBIT",
                    "APP_CREDIT_PK",
                    "APP_CREDIT",
                    "AP_QTY",
                    "AP_TRFAMT",
                    "VOUCHERNO",
                    "TR_DATE",
                    "DEBIT_PK",
                    "DEBIT",
                    "CREDIT_PK",
                    "CREDIT",
                    "CRT_BY",
                    "REMARK"

                ],
                data: this.dataListChecking
            };
            const result = await this._dsoCall(dso, "update", true);
            if (result) {
                this.dataListChecking = result;
                this.$refs.dataGridChecking.setDataSource(result);
                this.selectedRowKeysCheck = [];
            }
        },
        async getBiz_place() {
            this.bizPlaceList = [];
            const dso_bizplace_list = {
                type: 'list',
                selpro: 'SYS_SEL_BIZ_PLACE_V2',
                para: [this.selectedCompany, this.user.PK]
            }
            this.bizPlaceList = await this._dsoCall(dso_bizplace_list, 'select', false)
            if (this.bizPlaceList.length > 0) {
                this.lstBizPlace = this.bizPlaceList[0].PK;
            }
        },
        async onPrint() {
            //console.log(this.user);
            let p_param = [this.selectedCompany, this.lstDateType, this.Month_fr, this.Month_to, this.txtCust_Pk, this.txtPL_PK, this.txtAccount_PK, this.txtSlipNo, this.txtPONo, this.txtItem];

            let report_path = "report/60/50/rpt_6050125.xlsx";
            let report_name = "rpt_6050125_" + this.user.USER_ID + ".xlsx";
            let excel = [];

            excel = [
                //sheet1
                {
                    sheet: 1,

                    insertRange: [{
                        range: "A3:AH3",
                        proc: "AC_RPT_6050125_M",
                        params: p_param
                    }],
                    insertRows: [{
                            sequence: "break",
                            startRow: 5,
                            proc: "AC_RPT_6050125",
                            params: [...p_param],
                            dateColumns: ["IN_DATE", "APP_TR_DATE", "TR_DATE", "INVOICE_DATE", "DECLARATION_DT"],
                            // total: [
                            //   {   column: null, isDisplay: true, type: "SUM", text: this.$t("total"), isMerge: true, isGrandTotal: true , font: {  size: 15, bold: true } , merge: { from: 1, to: 5 }  }, //"Grand total: $[1] record(s) "
                            // ]
                        }

                    ]
                },
            ];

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
        },
    }
}
</script>
