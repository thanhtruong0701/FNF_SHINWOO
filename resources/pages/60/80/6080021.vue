<template>
<div>
    <GwGridLayout dense colsPerRow="1" @callBackHeight="parentHeight = $event">
        <BaseSelect colspan="2" :label="$t('company')" v-model="selCompany" :lstData="cboCompany" item-value="PK" item-text="TEXT" />
        <BaseSelect colspan="2" :label="$t('biz_place')" v-model="selBizPlace" :lstData="cboBizPlace" item-value="PK" item-text="TEXT" />
        <BaseSelect colspan="2" :label="$t('item_grp')" v-model="selItemGrp" :lstData="cboItemGrp" item-value="CODE" item-text="NAME" />
        <BaseSelect colspan="2" :label="$t('line')" v-model="selLineGrp" :lstData="cboLineGrp" item-value="CODE" item-text="NAME" />
        <div colspan="4" class="d-flex justify-end">
            <BaseButton icon_type="search" :btn_text="$t('search')" @onclick="onClickButton('btnSearch')" :disabled="isProcessing" />
            <BaseButton icon_type="add_new" :btn_text="$t('addnew')" :disabled="isProcessing" @onclick="onClickButton('btnAddNew')" />
            <BaseButton icon_type="save" :btn_text="$t('save')" :disabled="isProcessing" @onclick="onClickButton('btnSave')" />
            <BaseButton icon_type="delete" :btn_text="$t('delete')" :disabled="isProcessing" @onclick="onClickButton('btnDelete')" />
        </div>
        <!-- row 2 -->
        <BaseDatePicker colspan="1" :label="$t('active_fr')" v-model="Month_fr" month default></BaseDatePicker>
        <BaseDatePicker colspan="1" :label="$t('active_to')" v-model="Month_to" month default></BaseDatePicker>
        <BaseSelect colspan="2" :label="$t('log_wh')" v-model="selLogWH" :lstData="cboLogWH" item-value="CODE" item-text="NAME" />
        <BaseSelect colspan="2" :label="$t('acc_wh')" v-model="selAccWH" :lstData="cboAccWH" item-value="CODE" item-text="NAME" />
        <BaseSelect colspan="1" :label="$t('in_out_type')" v-model="cboInOutType" :lstData="selInOutType" item-value="CODE" item-text="NAME" />
        <BaseSelect colspan="2" :label="$t('tr_type')" v-model="selTranType" :lstData="cboTranType" item-value="CODE" item-text="NAME" />
        <div colspan="3" class="d-flex justify-end">
            <v-btn text icon color="red lighten-2" @click="onShowFullDetails">
                <v-icon color="orange darken-2">{{ this.myIcon}}</v-icon>
            </v-btn>
            <BaseButton :icon_type="btnIconType" :disabled="isProcessing" btn_type='icon' @onclick="toggleLeft" />
        </div>
        <BaseSelect v-show="!showGridMaster" outlined colspan="2" :label="$t('pl_type_list')" v-model="selPLType" :lstData="cboPLType" item-value="CODE" item-text="NAME" />
        <BaseInput v-show="!showGridMaster" outlined colspan="2" :label="$t('pl_cd_dedit')" v-model="txtPL_CD" @dblClick="openPLDialog('D')" :placeholder="$t('doubleclick_to_get_data')">
            <template v-slot:append>
                <v-tooltip bottom>
                    <template v-slot:activator="{ on }">
                        <v-icon v-on="on" :color="currentTheme" @click="openPLDialog('D')">mdi-window-restore</v-icon>
                    </template>
                    <span>{{ $t('show_account') }}</span>
                </v-tooltip>
                <v-tooltip bottom>
                    <template v-slot:activator="{ on }">
                        <v-icon v-on="on" :color="currentTheme" @click="onReset('1')">mdi-eraser</v-icon>
                    </template>
                    <span>{{ $t('reset') }}</span>
                </v-tooltip>
                <v-tooltip bottom>
                    <template v-slot:activator="{ on }">
                        <v-icon v-on="on" :color="currentTheme" @click="onFill('1')">mdi-content-duplicate</v-icon>
                    </template>
                    <span>{{ $t("fill", "common") }}</span>
                </v-tooltip>
            </template>
        </BaseInput>

        <BaseSelect v-show="!showGridMaster" outlined colspan="2" :label="$t('acc_type_list')" v-model="selAccountType" :lstData="cboAccountType" item-value="CODE" item-text="NAME" />
        <BaseInput v-show="!showGridMaster" outlined colspan="2" :label="$t('account_cd_debit')" v-model="txtAccount_CD" @dblClick="openAccountDialog('D')" :placeholder="$t('doubleclick_to_get_data')">
            <template v-slot:append>
                <v-tooltip>
                    <template v-slot:activator="{ on }">
                        <v-icon v-on="on" :color="currentTheme" @click="openAccountDialog('D')">mdi-window-restore</v-icon>
                    </template>
                    <span>{{ $t('show_account') }}</span>
                </v-tooltip>
                <v-tooltip>
                    <template v-slot:activator="{ on }">
                        <v-icon v-on="on" :color="currentTheme" @click="onReset('3')">mdi-eraser</v-icon>
                    </template>
                    <span>{{ $t('reset') }}</span>
                </v-tooltip>
                <v-tooltip>
                    <template v-slot:activator="{ on }">
                        <v-icon v-on="on" :color="currentTheme" @click="onFill('3')">mdi-content-duplicate</v-icon>
                    </template>
                    <span>{{ $t("fill", "common") }}</span>
                </v-tooltip>
            </template>
        </BaseInput>
        <BaseSelect v-show="!showGridMaster" outlined colspan="2" @iconclick="onFill('2')" :label="$t('lg_slip_type')" v-model="selSlipType" :lstData="cboSlipType" item-value="CODE" item-text="CODE_NM" />
        <div  colspan="1" v-show="!showGridMaster">
            <v-tooltip>
                <template v-slot:activator="{ on }">
                    <v-icon v-on="on" :color="currentTheme" @click="onFill('2')">mdi-content-duplicate</v-icon>
                </template>
                <span>{{ $t("fill") }}</span>
            </v-tooltip>
        </div>
        <BaseInput outlined colspan="1" :label="$t('contract_no')" v-model="lstCostYN" v-show="false" />
        <BaseInput outlined colspan="1" :label="$t('contract_no')" v-model="lstSysYN" v-show="false" />
        <div colspan="12">
            <v-row align="center">
                <v-col :cols="12 - rightCols" class="pa-1">
                    <v-row dense>
                        <v-col cols="12" class="pa-1" align="left">
                            <BaseGridView ref="dataGrid"   :header="Grdheaders" :max_height="parentHeight-180" selectionmode="multiplecellsextended" sel_procedure="LG_SEL_6080021" upd_procedure="LG_UPD_6080021" :filter_paras="grdSelParam" :update_paras="grdUpdParam" @cellClick="onCellClickGridLeft" />
                        </v-col>
                    </v-row>
                </v-col>
                <v-col :cols="rightCols" v-show="showRight" class="pa-1">
                    <v-row dense>
                        <v-col cols="12" class="pa-1" align="right">
                            <div class="d-flex justify-end">
                                <BaseButton icon_type="add_new" :btn_text="$t('addnew')" :disabled="false" @onclick="onClickButton('btnAddNew_DTL')" />
                                <BaseButton icon_type="save" :btn_text="$t('save')" :disabled="false" @onclick="onClickButton('btnSave_DTL')" />
                                <BaseButton icon_type="delete" :btn_text="$t('delete')" :disabled="false" @onclick="onClickButton('btnDelete_DTL')" />
                            </div>
                        </v-col>
                    </v-row>
                    <v-row dense>
                        <v-col cols="12" class="pa-1" align="left">
                            <BaseGridView ref="dataGridDtl" :header="Grdheaders_DTL" :max_height="parentHeight-200" sel_procedure="LG_SEL_6080021_DTL" upd_procedure="LG_UPD_6080021_DTL" :filter_paras="[this.key_gridleft]" :update_paras="[
                            'PK', 'TLG_LG_TRANS_WH_PK', 'TAC_ABACCTCODE_PK_DR', 'TAC_ABACCTCODE_PK_CR', 'TAC_ABPL_PK', 'USE_YN', 'TRANS_SLIP_TYPE', 'DESCRIPTION',
                            ]" @cellDblClick="openDialogDtl" />
                        </v-col>
                    </v-row>
                </v-col>
            </v-row>
        </div>
    </GwGridLayout>
    <!-- Data Table -->
    <partner-dialog ref="partnerDialog" @callBackData="handleReturnedPartner" />
    <account-slip-dialog ref="accountSlipDialog" :seqArray="seqArray" :currentSeq="currentSeq" />
    <alert-dialog ref="alertDialog"></alert-dialog>
    <cost-center-dialog ref="refPLCenterDebit" :companyPK="selCompany" @returnData="mappingPLDebitCenter"></cost-center-dialog>
    <account-dialog ref="accountDebitDialog" @returnAccountInfo="getUppAccDebitDialog"></account-dialog>
    <GwLoading :visible="isProcessing" />
</div>
</template>

<script>
import moment from "moment"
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
        CostCenterDialog: () => import("@/components/dialog/CostCenterDialog")
    },

    data: () => ({
        decreaseHeight: 150,
        limitHeightGridDetails: 550,
        //detail
        parentHeight: 0,
        cboCompany: [],
        selCompany: '',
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
        dataList: [],
        seqArray: [],
        currentSeq: null,
        cboItemGrp: [],
        selItemGrp: "",
        cboLineGrp: [],
        selLineGrp: "",
        selLogWH: "",
        wareHouseTypeList: [],
        cboLogWH: [],
        cboAccWH: [],
        selAccWH: "",
        selInOutType: [],
        cboInOutType: "",
        cboTranType: [],
        selTranType: "",
        txtPL_PK: '',
        txtPL_CD: '',
        txtPL_NM: '',
        txtAccount_PK: '',
        txtAccount_CD: '',
        txtAccount_NM: '',
        showGridMaster: false,
        myIcon: 'mdi-arrow-down-bold-box-outline',
        selectedItemKeys: [],
        selectList: [],
        lstCostYN: '',
        lstSysYN: '',
        accTransNameList: [],
        cboSlipType: [],
        selSlipType: 'ALL',
        cboPlCenter: [],
        cboBizPlace: [],
        selBizPlace: '',
        selAccountType: '',
        selPLType: '',
        cboAccountType: [],
        cboPLType: [],
        key_gridleft: null,

        rightCols: 0,
        showRight: false,
        btnIconType: "skip_prev",
    }),

    created() {
        this.getCompany();
        this.getListCodes();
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
        grdSelParam() {
            let _grdSelParam = [this.selCompany, this.selItemGrp, this.selLogWH, this.selAccWH,
                this.cboInOutType, this.selTranType, this.selLineGrp, this.Month_fr, this.Month_to,
                this.lstCostYN, this.lstSysYN, this.selBizPlace, this.selSlipType
            ];
            return _grdSelParam;
        },
        grdUpdParam() {
            let _grdUpdParam = [ 'PK', 'TLG_IN_WAREHOUSE_PK', 'ACC_WH_PK', 'TLG_IT_ITEMGRP_PK', 'TR_TYPE', 'ACC_TR_TYPE', 'SLIP_TYPE', 'TLG_PB_WORK_PROCESS_PK', 'DR2_AC_CD', 'DR_AC_CD', 'CR_AC_CD', 'D2_TAC_ABACCTCODE_PK', 'D_TAC_ABPL_PK', 'C_TAC_ABPL_PK', 'REF_ITEM_GROUP_PK', 'REF_WAREHOUSE_PK', 'REF_ACC_WH_PK', 'D_TAC_ABACCTCODE_PK', 'C_TAC_ABACCTCODE_PK', 'FROM_MONTH', 'TO_MONTH', 'COST_YN', 'SYS_YN', 'DESCRIPTION', 'TAC_ABACCTCODE_PK_VAT', 'TAC_ABACCTCODE_PK_AR', 'TAC_ABACCTCODE_PK_REV', 'TAC_ABACCTCODE_PK_ADV', 'TAC_ABACCTCODE_TO_DR', 'TAC_ABACCTCODE_TO_CR', ];
            return _grdUpdParam
        },
        Grdheaders() {
            return [
                { dataField: "TLG_IN_WAREHOUSE_PK", caption: this.$t("tlg_in_warehouse_pk"), lookup: { dataSource: this.cboLogWH, displayExpr: 'NAME', valueExpr: 'CODE' }, width: "250", allowEditing: true },
                { dataField: "ACC_WH_PK", caption: this.$t("acc_wh_pk"), lookup: { dataSource: this.cboAccWH, displayExpr: 'NAME', valueExpr: 'CODE' }, width: "250", allowEditing: true },
                { dataField: "TLG_IT_ITEMGRP_PK", caption: this.$t("tlg_it_itemgrp_pk"), lookup: { dataSource: this.cboItemGrp, displayExpr: 'NAME', valueExpr: 'CODE' }, width: "200", allowEditing: true },
                { dataField: "TR_TYPE", caption: this.$t("tr_type"), lookup: { dataSource: this.cboTranType, displayExpr: 'NAME', valueExpr: 'CODE' }, width: "200", allowEditing: true },
                { dataField: "ACC_TR_TYPE", caption: this.$t("acc_tr_type"), lookup: { dataSource: this.accTransNameList, displayExpr: 'NAME', valueExpr: 'CODE' }, width: "200", allowEditing: true },
                { dataField: "SLIP_TYPE", caption: this.$t("slip_type"), lookup: { dataSource: this.cboSlipType, displayExpr: 'CODE_NM', valueExpr: 'CODE' }, width: "200", allowEditing: true },
                { dataField: "TLG_PB_WORK_PROCESS_PK", caption: this.$t("tlg_pb_work_process_pk"), lookup: { dataSource: this.cboLineGrp, displayExpr: 'NAME', valueExpr: 'CODE' }, width: "100", allowEditing: true },{ dataField: "DR2_AC_CD", caption: this.$t("dr2_ac_cd_"), width: "100", allowEditing: false },
                { dataField: "DR_AC_CD", caption: this.$t("dr_ac_cd"), width: "100", allowEditing: false },
                { dataField: "CR_AC_CD", caption: this.$t("cr_ac_cd"), width: "100", allowEditing: false },
                { dataField: "D_TAC_ABPL_PK", caption: this.$t("d_tac_abpl_pk"), lookup: { dataSource: this.cboPlCenter, displayExpr: 'NAME', valueExpr: 'PK' }, width: "100", allowEditing: true },
                { dataField: "C_TAC_ABPL_PK", caption: this.$t("c_tac_abpl_pk"), lookup: { dataSource: this.cboPlCenter, displayExpr: 'NAME', valueExpr: 'PK' }, width: "100", allowEditing: true },
                { dataField: "REF_ITEM_GROUP_PK", caption: this.$t("ref_item_group_pk"), lookup: { dataSource: this.cboItemGrp, displayExpr: 'NAME', valueExpr: 'CODE' }, width: "100", allowEditing: true },
                { dataField: "REF_WAREHOUSE_PK", caption: this.$t("ref_warehouse_pk"), lookup: { dataSource: this.cboLogWH, displayExpr: 'NAME', valueExpr: 'CODE' }, width: "100", allowEditing: true },
                { dataField: "REF_ACC_WH_PK", caption: this.$t("ref_acc_wh_pk"), lookup: { dataSource: this.cboAccWH, displayExpr: 'NAME', valueExpr: 'CODE' }, width: "100", allowEditing: true },
                { dataField: "FROM_MONTH", caption: this.$t("from_month"), width: "100", format: "MM-yyyy", dataType: "date", allowEditing: true },
                { dataField: "TO_MONTH", caption: this.$t("to_month"), width: "100", format: "MM-yyyy", dataType: "date", allowEditing: true },
                { dataField: "COST_YN", caption: this.$t("cost_yn"), dataType: "checkbox", alignment: "center", width: "50", allowEditing: true },
                { dataField: "SYS_YN", caption: this.$t("sys_yn"), dataType: "checkbox", alignment: "center", width: "50", allowEditing: true },
                { dataField: "DESCRIPTION", caption: this.$t("description"), width: "100", allowEditing: true },
                { dataField: "AC_CD_VAT", caption: this.$t("ac_cd_vat"), width: "100", allowEditing: false },
                { dataField: "AC_CD_AR", caption: this.$t("ac_cd_ar"), width: "100", allowEditing: false },
                { dataField: "AC_CD_REV", caption: this.$t("ac_cd_rev"), width: "100", allowEditing: false },
                { dataField: "AC_CD_ADV", caption: this.$t("ac_cd_adv"), width: "100", allowEditing: false },
                { dataField: "AC_CD_TO_DR", caption: this.$t("ac_cd_to_dr"), width: "100", allowEditing: false },
                { dataField: "AC_CD_TO_CR", caption: this.$t("ac_cd_to_cr"), width: "100", allowEditing: false },
            ]
        },
        Grdheaders_DTL() {
            return [
                { dataField: "AC_CD_DR", caption: this.$t("dr_ac_cd"), width: "100" },
                { dataField: "AC_NM_DR", caption: this.$t("dr_ac_nm"), width: "100" },
                { dataField: "AC_CD_CR", caption: this.$t("cr_ac_cd"), width: "100" },
                { dataField: "AC_NM_CR", caption: this.$t("cr_ac_nm"), width: "100" },
                { dataField: "PL_CD", caption: this.$t("pl_cd"), },
                { dataField: "PL_NM", caption: this.$t("pl_nm"), },
                { dataField: "USE_YN", caption: this.$t('use_yn'), cssClass: "cell-align-center", dataType: "checkbox" },
                { dataField: "DESCRIPTION", caption: this.$t("description"), width: "100" }
            ]
        },
    },
    mounted() {
        //this.selCompany = this.user.TCO_COMPANY_PK;
    },
    watch: {
        selCompany(val) {
            this.getBizPlace()
        },
        selBizPlace(val) {
            this.getWH();
            setTimeout(() => {
                this.onClickButton('btnSearch');
            }, 2000);
        }
    },
    methods: {
        toggleLeft() {
            this.showRight = this.showRight ? false : true;
            this.rightCols = !this.showRight ? 0 : 4;
            this.btnIconType = !this.showRight ? "skip_prev" : "skip_next";
            this.$refs.dataGrid.resizeColumns();
        },
        async getCompany() {
            const dso_company_list = {
                type: 'list',
                selpro: 'SYS_SEL_LIST_COMPANY',
                para: [this.user.PK]
            }
            this.cboCompany = await this._dsoCall(dso_company_list, 'select', false)
            this.selCompany = this.cboCompany[0].PK
        },
        async getListCodes() {
            const dso_pro_grp_list = {
                type: 'list',
                selpro: 'SYS_SEL_LIST_PROGRP',
                para: [this.user.PK]
            }
            this.cboItemGrp = await this._dsoCall(dso_pro_grp_list, 'select', false)
            this.cboItemGrp.unshift({
                CODE: "",
                NAME: "Select ALL"
            });
            this.selItemGrp = '';

            const dso_line_grp_list = {
                type: 'list',
                selpro: 'SYS_SEL_LIST_LINEGRP',
                para: [this.user.PK]
            }
            this.cboLineGrp = await this._dsoCall(dso_line_grp_list, 'select', false)
            this.cboLineGrp.unshift({
                CODE: "ALL",
                NAME: "Select ALL"
            });
            this.selLineGrp = 'ALL';

            this.selInOutType.unshift({
                CODE: "ALL",
                NAME: "Select ALL"
            }, {
                CODE: "I",
                NAME: "I * IN"
            }, {
                CODE: "O",
                NAME: "O * OUT"
            });
            this.cboInOutType = 'ALL';

            const dso_trtype_list = {
                type: 'list',
                selpro: 'SYS_SEL_LIST_TRTYPE',
                para: [this.user.PK]
            }
            this.cboTranType = await this._dsoCall(dso_trtype_list, 'select', false)
            this.cboTranType.unshift({
                CODE: "ALL",
                NAME: "Select ALL"
            });
            this.selTranType = 'ALL';
        },
        async getBizPlace() {
            const dso_bizplace_list = {
                type: 'list',
                selpro: 'SYS_SEL_BIZ_PLACE_V2',
                para: [this.selCompany, this.user.PK]
            }
            this.cboBizPlace = await this._dsoCall(dso_bizplace_list, 'select', false)
            if (this.cboBizPlace.length > 0) {
                this.selBizPlace = this.cboBizPlace[0].PK;
            } else {
                this.selBizPlace = [];
            }
            this.changeCompany();
        },
        async getWH() {
            const dsoLogWH = {
                type: 'list',
                selpro: 'AC_SEL_6080021_LG_WH_NC', //SYS_SEL_LIST_WHTYPE_2
                para: [this.selCompany, this.selBizPlace]
            }
            this.cboLogWH = await this._dsoCall(dsoLogWH, 'select', false)
            this.cboLogWH.unshift({ CODE: "ALL", NAME: "Select ALL" });
            this.selLogWH = 'ALL';

            const dsoAccWH = {
                type: 'list',
                selpro: 'AC_SEL_6080021_AC_WH_NC', //'SYS_SEL_LIST_WH_ACC',
                para: [this.selCompany, this.selBizPlace]
            }
            this.cboAccWH = await this._dsoCall(dsoAccWH, 'select', false)
            console.log('1 ', this.cboAccWH);
            this.cboAccWH.unshift({ CODE: "ALL", NAME: "Select ALL" });
            this.selAccWH = 'ALL';
        },
        async changeCompany() {
            // const dsoAccountWH = {
            //     type: 'list',
            //     selpro: 'LG_LST_6080020_COMPANY',
            //     para: [this.selCompany, this.selLogWH]
            // }
            // this.cboAccWH = await this._dsoCall(dsoAccountWH, 'select', false)
            // this.selAccWH = 'ALL';

            const dso_PL_grp_list = {
                type: 'list',
                selpro: 'SYS_SEL_COST_CENTER_DIALOG',
                para: [this.selCompany, '', '']
            }
            this.cboPlCenter = await this._dsoCall(dso_PL_grp_list, 'select', false)

            const parentCodes = ["LGIN0210", "ACI00001", "LGIN0204"]; //"LGIN0210" wh type, ACI00001 acc trans type, LGIN0204 lg slip type
            const results = await this._getCommonCode2(parentCodes, this.selCompany)
            if (results.length) {

                this.accTransNameList = results[1].sort(function (a, b) {
                    return a.CODE - b.CODE;
                });;
                this.cboSlipType = results[2].sort(function (a, b) {
                    return a.CODE - b.CODE;
                });
                this.cboSlipType.push({
                    CODE: "ALL",
                    CODE_NM: this.$t("Select ALL")
                });
            }

            //ACC_type_list
            const dsoACType = {
                type: 'list',
                selpro: 'SYS_SEL_ACC_PL_TYPE',
                para: ["ACC", this.selCompany, "ACJS0100"]
            }
            this.cboAccountType = await this._dsoCall(dsoACType, 'select', false);
            this.selAccountType = 'D';

            //P_type_list
            const dso_pl_type_list = {
                type: 'list',
                selpro: 'SYS_SEL_ACC_PL_TYPE',
                para: ["PL", this.selCompany, "ACJS0110"]
            }
            this.cboPLType = await this._dsoCall(dso_pl_type_list, 'select', false);
            this.selPLType = 'D';
        },
        handleReturnedPartner(data) {
            this.partnerPK = data.PK
            this.partner = `${data.PARTNER_ID} - ${data.PARTNER_NAME}`
        },

        async search() {
            this.$refs.dataGrid.loadData();
        },
        onCellClickGridLeft(e) {
            if (this.showRight == false) return;
            console.log(e);
            this.key_gridleft = e.data.PK;
            this.$refs.dataGridDtl.loadData();
        },
        openDialogDtl({
            data,
            column,
            columnindex,
            rowindex,
            value,
            rowType,
            e
        }) {
            this.itemClickRow = data;
            if (column.dataField == "AC_CD_DR" || column.dataField == "AC_CD_DR") {
                this.multiSelectMode = false;
                this.action = 'popupACC_DR'
                this.$refs.accountDebitDialog.dialogIsShow = true;
            }
            if (column.dataField == "AC_CD_CR" || column.dataField == "AC_CD_CR") {
                this.multiSelectMode = false;
                this.action = 'popupACC_CR'
                this.$refs.accountDebitDialog.dialogIsShow = true;
            }
            if (column.dataField == "PL_CD" || column.dataField == "PL_NM") {
                this.multiSelectMode = false;
                this.action = 'popupPL'
                this.$refs.refPLCenterDebit.dialogIsShow = true;
            }
        },
        openPLDialog(obj) {
            switch (obj) {
                case "D":
                    this.action = '';
                    this.$refs.refPLCenterDebit.dialogIsShow = true
                    break;
                case "C":
                    this.action = '';
                    this.$refs.refPLCenterCrebit.dialogIsShow = true
                    break;
            }
        },
        onFill(obj) {
            let userIdx = 0; //this.$refs.dataGrid.getDataSource().findIndex((d) => d["PK"] == this.selectList.PK);
            switch (obj) {
                case "1":
                    if (userIdx > -1) {
                        if (this.selPLType == "D") {
                            this.$refs.dataGrid.setCellSelected("D_TAC_ABPL_PK", this.txtPL_PK)
                        }
                        if (this.selPLType == "C") {
                            this.$refs.dataGrid.setCellSelected("C_TAC_ABPL_PK", this.txtPL_PK)
                        }
                    }
                    break;
                case "3":
                    if (userIdx > -1) {
                        if (this.selAccountType == "D2") {
                            this.$refs.dataGrid.setCellSelected("D2_TAC_ABACCTCODE_PK", this.txtAccount_PK);
                            this.$refs.dataGrid.setCellSelected("DR2_AC_CD", this.txtAccount_NM)
                        }
                        if (this.selAccountType == "D") {
                            this.$refs.dataGrid.setCellSelected("D_TAC_ABACCTCODE_PK", this.txtAccount_PK);
                            this.$refs.dataGrid.setCellSelected("DR_AC_CD", this.txtAccount_NM)
                        }
                        if (this.selAccountType == "C") {
                            this.$refs.dataGrid.setCellSelected("C_TAC_ABACCTCODE_PK", this.txtAccount_PK);
                            this.$refs.dataGrid.setCellSelected("CR_AC_CD", this.txtAccount_NM)
                        }
                        if (this.selAccountType == "VAT") {
                            this.$refs.dataGrid.setCellSelected("TAC_ABACCTCODE_PK_VAT", this.txtAccount_PK);
                            this.$refs.dataGrid.setCellSelected("AC_CD_VAT", this.txtAccount_NM)
                        }
                        if (this.selAccountType == "AR") {
                            this.$refs.dataGrid.setCellSelected("TAC_ABACCTCODE_PK_AR", this.txtAccount_PK);
                            this.$refs.dataGrid.setCellSelected("AC_CD_AR", this.txtAccount_NM)
                        }
                        if (this.selAccountType == "REV") {
                            this.$refs.dataGrid.setCellSelected("TAC_ABACCTCODE_PK_REV", this.txtAccount_PK);
                            this.$refs.dataGrid.setCellSelected("AC_CD_REV", this.txtAccount_NM)
                        }
                        if (this.selAccountType == "ADV") {
                            this.$refs.dataGrid.setCellSelected("TAC_ABACCTCODE_PK_ADV", this.txtAccount_PK);
                            this.$refs.dataGrid.setCellSelected("AC_CD_ADV", this.txtAccount_NM)
                        }
                        if (this.selAccountType == "DT") {
                            this.$refs.dataGrid.setCellSelected("TAC_ABACCTCODE_TO_DR", this.txtAccount_PK);
                            this.$refs.dataGrid.setCellSelected("AC_CD_TO_DR", this.txtAccount_NM)
                        }
                        if (this.selAccountType == "CT") {
                            this.$refs.dataGrid.setCellSelected("TAC_ABACCTCODE_TO_CR", this.txtAccount_PK);
                            this.$refs.dataGrid.setCellSelected("AC_CD_TO_CR", this.txtAccount_NM)
                        }
                    }
                    break;
                case '2':
                    if (this.selSlipType != "ALL") {
                        this.$refs.dataGrid.setCellSelected("SLIP_TYPE", this.selSlipType);
                    }

                    break;
            }
        },
        openAccountDialog(obj) {
            switch (obj) {
                case "D":
                    this.action = '';
                    this.$refs.accountDebitDialog.dialogIsShow = true
                    break;
                case "C":
                    this.action = '';
                    this.$refs.accountCrebitDialog.dialogIsShow = true
                    break;
            }
        },
        onReset(obj) {
            switch (obj) {
                case "1":
                    this.txtPL_PK = "";
                    this.txtPL_CD = "";
                    this.txtPL_NM = "";
                    break;

                case "2":
                    this.txtPL_C_PK = "";
                    this.txtPL_CD_C = "";
                    this.txtPL_NM_C = "";
                    break;

                case "3":
                    this.txtAccount_PK = "";
                    this.txtAccount_CD = "";
                    this.txtAccount_NM = "";
                    break;
            }
        },
        getUppAccDebitDialog(item) {
            if (this.action == 'popupACC_DR') {
                this.$refs.dataGridDtl.setCellSelected("AC_CD_DR", item.AC_CD);
                this.$refs.dataGridDtl.setCellSelected("AC_NM_DR", item.AC_NM);
                this.$refs.dataGridDtl.setCellSelected("TAC_ABACCTCODE_PK_DR", item.PK);
            } else if (this.action == 'popupACC_CR') {

                this.$refs.dataGridDtl.setCellSelected("AC_CD_CR", item.AC_CD);
                this.$refs.dataGridDtl.setCellSelected("AC_NM_CR", item.AC_NM);
                this.$refs.dataGridDtl.setCellSelected("TAC_ABACCTCODE_PK_CR", item.PK);
            } else {
                if (item) {
                    this.action = ''
                    this.txtAccount_PK = item.PK;
                    this.txtAccount_CD = item.AC_CD + " - " + item.AC_NM;
                    this.txtAccount_NM = item.AC_CD;
                }
            }
        },
        mappingPLDebitCenter(item) {
            if (this.action == 'popupPL') {
                this.$refs.dataGridDtl.setCellSelected("PL_CD", item.CODE);
                this.$refs.dataGridDtl.setCellSelected("PL_NM", item.NAME);
                this.$refs.dataGridDtl.setCellSelected("TAC_ABPL_PK", item.PK);
            } else {
                this.action = '';
                if (item) {
                    this.txtPL_PK = item.PK;
                    this.txtPL_CD = item.CODE + " - " + item.NAME;
                    this.txtPL_NM = item.CODE;
                }
            }
        },
        mappingPLCenter(obj) {
            switch (obj) {
                case "D":
                    this.Param = "CODC0010";
                    break;
            }
        },
        async onClickButton(obj) {
            switch (obj) {
                case 'btnSearch':
                    this.$refs.dataGrid.loadData();
                    break;
                case 'btnAddNew':
                    //this.$refs.dataGrid.reRender();
                    const time = new Date()
                    this.$refs.dataGrid.addRowStruct({
                        PK: "",
                        TLG_IN_WAREHOUSE_PK: "",
                        ACC_WH_PK: "",
                        TLG_IT_ITEMGRP_PK: null,
                        TR_TYPE: "",
                        ACC_TR_TYPE: "",
                        SLIP_TYPE: "",
                        TLG_PB_WORK_PROCESS_PK: "",
                        DR2_AC_CD: "",
                        DR_AC_CD: "",
                        CR_AC_CD: "",
                        D2_TAC_ABACCTCODE_PK: "",
                        D_TAC_ABPL_PK: "",
                        C_TAC_ABPL_PK: "",
                        REF_ITEM_GROUP_PK: null,
                        REF_WAREHOUSE_PK: null,
                        REF_ACC_WH_PK: "",
                        D_TAC_ABACCTCODE_PK: "",
                        C_TAC_ABACCTCODE_PK: "",
                        FROM_MONTH: moment(String(time)).format('YYYYMMDD'),
                        TO_MONTH: "",
                        COST_YN: "Y",
                        SYS_YN: "Y",
                        DESCRIPTION: "",
                        AC_CD_VAT: "",
                        AC_CD_AR: "",
                        AC_CD_REV: "",
                        AC_CD_ADV: "",
                        AC_CD_TO_DR: "",
                        AC_CD_TO_CR: "",
                        TAC_ABACCTCODE_PK_VAT: "",
                        TAC_ABACCTCODE_PK_AR: "",
                        TAC_ABACCTCODE_PK_REV: "",
                        TAC_ABACCTCODE_PK_ADV: "",
                        TAC_ABACCTCODE_TO_DR: "",
                        TAC_ABACCTCODE_TO_CR: "",
                    });
                    break;
                case 'btnSave':
                    this.$refs.dataGrid.saveData();
                    break;
                case 'btnDelete':
                    this.$refs.dataGrid.deleteRows();
                    this.$refs.dataGrid.saveData();
                    break;
                case 'btnAddNew_DTL':
                    //this.$refs.dataGridDtl.reRender();
                    this.$refs.dataGridDtl.addRowStruct({
                        PK: "",
                        TLG_LG_TRANS_WH_PK: this.key_gridleft,
                        TAC_ABACCTCODE_PK_DR: "",
                        TAC_ABACCTCODE_PK_CR: "",
                        TAC_ABPL_PK: "",
                        TRANS_SLIP_TYPE: "",
                        USE_YN: "Y",
                        DESCRIPTION: "",
                    });
                    break;
                case 'btnSave_DTL':
                    this.$refs.dataGridDtl.saveData();
                    break;
                case 'btnDelete_DTL':
                    this.$refs.dataGridDtl.deleteRows();
                    this.$refs.dataGridDtl.saveData();
                    break;
            }
        },
        selectionChanged({
            data
        }) {
            this.selectList = data;
        },
        onShowFullDetails() {
            if (this.myIcon == "mdi-arrow-up-bold-box-outline") {
                this.myIcon = "mdi-arrow-down-bold-box-outline";
                this.showGridMaster = false;
            } else {
                this.myIcon = "mdi-arrow-up-bold-box-outline";
                this.showGridMaster = true;
            }
            if (this.showGridMaster)
                this.limitHeightGridDetails = this.windowHeight - (320 + this.decreaseHeight);
            else this.limitHeightGridDetails = this.windowHeight - 320;
        },
        async print() {
            var txtBookCCY = "";
            var print_amt_info = "";
            var company_info = this.cboCompany.find(x => x.PK == this.selCompany);
            const lst_print_amt_info = await this._getCommonCode("TPS0055", 0);
            if (lst_print_amt_info.length > 0) {
                print_amt_info = lst_print_amt_info.find(x => x.DEF_YN == "Y").CODE;
            }
            const lst_CIRCULARS = await this._getCommonCode("AC150001", 0);
            var CIRCULARS_info = "";
            if (lst_CIRCULARS.length > 0) {
                CIRCULARS_info = lst_CIRCULARS[0].CODE;
            }
            var report_info = this.reportList.find(x => x.CODE == this.selectedReport);

            if (report_info.VAL1 == "" || report_info.VAL1 == "null" || report_info.VAL1 == null || report_info.VAL1 == undefined) {
                var MSG_ERR = "PLS_REGISTER_REPORT_ID_WITH_COMONCODE_" + "GFQC0029";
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
                P_COMP_ADD: company_info.ADDR2,
                P_CIRCULARS: CIRCULARS_info,
                P_PRINT_AMOUNT: print_amt_info,
                P_BOOK_CCY: txtBookCCY,
                P_COMPANY: this.selCompany,
                P_SEQ: this.seq,
                P_VOUCHER_TYPE: this.selectedVoucherType,
                P_CUST_CD: this.partner,
                P_STATUS: this.selectedStatus,
                P_VOUCHER_NO: this.voucherNo,
                P_TR_FR_DT: this.dateFrom,
                P_TR_TO_DT: this.dateTo,
                P_RP_PERSON: this.rpPerson,
                P_DESC1: this.description,
                P_DESC2: this.descriptionLocal,
                P_LANG: this.selectedLang
            }];
            var file_nm = report_info.VAL3 + "_" + this.user.USER_ID + ".xlsx";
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
        }
    }
}
</script>
