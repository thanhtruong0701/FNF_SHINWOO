<!-- ================================================================= BEGIN DESIGN LAYOUT======================================================================================= -->
<template>
<v-container fluid class="pa-0" v-resize="onResize">
    <v-row no-gutters class=" pl-2 pt-2">
        <v-col cols="4">
            <v-row no-gutters class="pb-2">
                <v-col cols="12">
                    <v-card>
                        <v-row no-gutters class="pl-3 pr-3 pt-3 pb-3">
                            <v-col cols="12">
                                <BaseSelect :label="$t('company')" v-model="sel_Company" :lstData="cbo_Company" item-value="PK" item-text="TEXT" />
                            </v-col>
                        </v-row>
                        <v-row no-gutters class="pl-3 pr-3 pt-3 pb-3">
                            <v-col cols="12">
                                <BaseInput :label="$t('pl_code')" v-model="txtPl_CodeName" />
                            </v-col>
                        </v-row>
                        <v-row no-gutters class="pl-3 pr-3 pt-3 pb-3">
                            <v-col cols="12">
                                <BaseInput :label="$t('allocate')" v-model="txtAllocate" />
                            </v-col>
                        </v-row>
                        <v-row no-gutters class="pl-3 pt-3 pr-3 pb-3">
                            <v-col cols="3" class="pl-1 ">
                                <BaseDatePicker v-model="from_month" :label="$t('from_month')" month default></BaseDatePicker>
                            </v-col>
                            <v-col cols="3" class="pl-1 ">
                                <BaseDatePicker v-model="to_month" :label="$t('to_month')" month default></BaseDatePicker>
                            </v-col>
                            <v-col cols="4" class="pr-3">
                                <v-checkbox dense hide-details class="mt-0" true-value="Y" false-value="N" :label="$t('active_yn')" v-model="activeYN"></v-checkbox>
                            </v-col>
                            <v-col cols="2" class="pl-1">
                                <div class="d-flex justify-end">
                                    <BaseButton icon_type="search" :btn_text="$t('search')" @onclick="getLeftData()" :disabled="isProcessing" />
                                </div>
                            </v-col>
                        </v-row>
                    </v-card>
                </v-col>
            </v-row>
            <v-row>
                <DataGridView ref="grdMstLeft" :max_height="limitHeight" :header="[
                            {
                                dataField: 'SEQ',
                                caption: this.$t('seq'),
                                allowEditing: false
                            },
                            {
                                dataField: 'ALLEXP_ID',
                                caption: this.$t('allexp_id'),
                                allowEditing: false
                            },
                            {
                                dataField: 'ALLEXP_NM',
                                caption: this.$t('allexp_nm'),
                                allowEditing: false,
                            },
                            {
                                dataField: 'ACTIVE_YN',
                                caption: this.$t('active_yn'),
                                cellTemplate: 'checkbox',
                                allowEditing: false,
                            }
                        ]" sel_procedure="AC_SEL_6080060_SEARCH" select_mode="MultipleHideBox" :auto_load="false" :filter_paras="[
                            this.sel_Company,
                            this.txtPl_CodeName,
                            this.txtAllocate,
                            this.activeYN,
                            this.from_month,
                            this.to_month,
                        ]" @cellClickData="onCellClickGridLeft" @is_process="isProcessing = $event" />
            </v-row>
        </v-col>
        <v-col cols="8" class="pl-5">
            <v-card class="pa-0">
                <v-row no-gutters class="pb-2">
                    <v-col cols="12">
                        <v-row dense>
                            <v-col cols="12" align="right">
                                <div class="d-flex justify-end">
                                    <BaseButton icon_type="new" :btn_text="$t('new')" @onclick="onClickButtonMST('btnAddNewMaster')" :disabled="isProcessing" />
                                    <BaseButton icon_type="save" :btn_text="$t('save')" @onclick="onClickButtonMST('btnSaveMaster')" :disabled="isProcessing" />
                                    <BaseButton icon_type="delete" :btn_text="$t('delete')" @onclick="onClickButtonMST('btnDeleteMaster')" :disabled="isProcessing" />
                                    <BaseButton icon_type="copy" :btn_text="$t('copy')" @onclick="onClickButtonMST('btnCopyMaster')" :disabled="isProcessing" />
                                </div>
                            </v-col>
                        </v-row>
                        <v-row no-gutters class="pl-5 pb-2">
                            <v-col cols="4" class="pl-3">
                                <BaseSelect :label="$t('company')" v-model="mstData.TCO_COMPANY_PK" :lstData="cbo_Company1" item-value="PK" item-text="TEXT" />
                            </v-col>
                            <v-col cols="4" class="pl-3">
                                <BaseSelect :label="$t('type_group')" v-model="mstData.TYPE_GROUP" :lstData="typeTypeGroup" item-value="CODE" item-text="NAME" />
                            </v-col>
                            <v-col cols="4" class="pl-3">
                                <v-text-field dense hide-details readonly :placeholder="$t('doubleclick_to_get_data')" :label="$t('pl')" @dblclick="openPlCenter" v-model="mstData.PL_CD">
                                    <template v-slot:append>
                                        <v-tooltip bottom>
                                            <template v-slot:activator="{ on }">
                                                <v-icon v-on="on" :color="currentTheme" @click="openPlCenter">mdi-window-restore</v-icon>
                                            </template>
                                            <span>{{ $t('show_pl') }}</span>
                                        </v-tooltip>
                                        <v-tooltip bottom>
                                            <template v-slot:activator="{ on }">
                                                <v-icon v-on="on" :color="currentTheme" @click="onClearPL">mdi-eraser</v-icon>
                                            </template>
                                            <span>{{ $t('reset') }}</span>
                                        </v-tooltip>
                                    </template>
                                </v-text-field>
                            </v-col>
                        </v-row>
                        <v-row no-gutters class="pl-5 pb-2">
                            <v-col cols="4" class="pl-3">
                                <BaseInput :label="$t('allcate_id')" v-model="mstData.ALLEXP_ID" />
                            </v-col>
                            <v-col cols="4" class="pl-3">
                                <v-row align="center" justify="space-between" no-gutters>
                                    <v-col md="6">
                                        <BaseDatePicker :label="$t('period_from')" v-model="mstData.STD_YM" month></BaseDatePicker>
                                    </v-col>
                                    <v-col md="6" class="pl-5">
                                        <BaseDatePicker :label="$t('period_to')" v-model="mstData.EDT_YM" month></BaseDatePicker>
                                    </v-col>
                                </v-row>
                            </v-col>
                            <v-col cols="2" class="pl-2">
                                <v-checkbox dense hide-details class="mt-0" true-value="Y" false-value="N" :label="$t('active')" v-model="mstData.ACTIVE_YN"></v-checkbox>
                            </v-col>
                        </v-row>
                        <v-row no-gutters class="pl-5 pb-2">
                            <v-col cols="4" class="pl-3">
                                <BaseInput :label="$t('allcate_nm')" v-model="mstData.ALLEXP_NM" />
                            </v-col>
                            <v-col cols="4" class="pl-5 pr-5">
                                <BaseInput :label="$t('crt_by')" v-model="mstData.CRT_BY" />
                            </v-col>
                            <v-btn text icon color="red lighten-2" @click="onShowFullDetails">
                                <v-icon color="orange darken-2">{{ this.myIcon}}</v-icon>
                            </v-btn>
                        </v-row>
                    </v-col>
                </v-row>
                <v-row justify="start" class="pl-5 pb-2" v-if="showGridMaster">
                    <v-col cols="4" class="pl-7">
                        <v-row align="center" justify="center">
                            <v-col md="10">
                                <BaseSelect :label="$t('allcate_criteria')" v-model="lstCriteria" :lstData="typeCriteria" item-value="CODE" item-text="NAME" />
                            </v-col>
                            <v-col md="2" class="text-left">
                                <v-tooltip bottom>
                                    <template v-slot:activator="{ on }">
                                        <v-btn icon tile :color="currentTheme" :disabled="isProcessing" @click="onFill('allo_crt')" v-on="on">
                                            <v-icon>mdi-content-duplicate</v-icon>
                                        </v-btn>
                                    </template>
                                    <span>{{ $t("fill", "common") }}</span>
                                </v-tooltip>
                            </v-col>
                        </v-row>
                    </v-col>
                    <v-col cols="4" class="pl-7">
                        <v-row align="center" justify="center">
                            <v-col md="10">
                                <BaseSelect :label="$t('allcate_crt_grp')" v-model="lstCriteriaGrp" :lstData="typeCriteriaGrp" item-value="CODE" item-text="NAME" />
                            </v-col>
                            <v-col md="2" class="text-left">
                                <v-tooltip bottom>
                                    <template v-slot:activator="{ on }">
                                        <v-btn icon tile :color="currentTheme" :disabled="isProcessing" @click="onFill('allo_crt_grp')" v-on="on">
                                            <v-icon>mdi-content-duplicate</v-icon>
                                        </v-btn>
                                    </template>
                                    <span>{{ $t("fill", "common") }}</span>
                                </v-tooltip>
                            </v-col>
                        </v-row>
                    </v-col>
                </v-row>
                <v-row dense class="pl-5">
                    <v-col cols="6" class="pl-5">
                        <v-btn-toggle dense mandatory :color="currentTheme" v-model="selectedTab">
                            <v-btn value="tabAllocateACCD">{{ $t("allocate_accode")}}</v-btn>
                            <v-btn value="tabAllocateCostGrp">{{ $t("allocate_cost_grp")}}</v-btn>
                        </v-btn-toggle>
                    </v-col>
                </v-row>
                <!-- show  tabAllocateACCD-->
                <v-row dense v-show="selectedTab == 'tabAllocateACCD'">
                    <v-col cols="2"></v-col>
                    <v-col cols="5" class="pl-5">
                        <BaseInput :label="$t('account')" v-model="txtAccountCode" />
                    </v-col>
                    <v-col cols="5" align="right">
                        <div class="d-flex justify-end">
                            <BaseButton icon_type="new" :btn_text="$t('new')" @onclick="onClickButtonACC('btnAddNewACC')" :disabled="isProcessing" />
                            <BaseButton icon_type="save" :btn_text="$t('save')" @onclick="onClickButtonACC('btnSaveACC')" :disabled="isProcessing" />
                            <BaseButton icon_type="delete" :btn_text="$t('delete')" @onclick="onClickButtonACC('btnDeleteACC')" :disabled="isProcessing" />
                        </div>
                    </v-col>
                </v-row>
                <!-- show  tabAllocateCostGrp-->
                <v-row dense v-show="selectedTab == 'tabAllocateCostGrp'">
                    <v-col cols="2"></v-col>
                    <v-col cols="5" class="pl-3">
                        <BaseInput :label="$t('group')" v-model="txtGroup" />
                    </v-col>
                    <v-col cols="5" align="right">
                        <div class="d-flex justify-end">
                            <BaseButton icon_type="new" :btn_text="$t('new')" @onclick="onClickButtonGRP('btnAddNewGRP')" :disabled="isProcessing" />
                            <BaseButton icon_type="save" :btn_text="$t('save')" @onclick="onClickButtonGRP('btnSaveGRP')" :disabled="isProcessing" />
                            <BaseButton icon_type="delete" :btn_text="$t('delete')" @onclick="onClickButtonGRP('btnDeleteGRP')" :disabled="isProcessing" />
                        </div>
                    </v-col>
                </v-row>
                <!-- show  grid tabAllocateACCD-->
                <v-row class="pl-5 pr-5">
                    <DataGridView v-show="selectedTab == 'tabAllocateACCD'" ref="grdAcc" :max_height="limitHeight_ACC" :header="AlloAccHeaders" select_mode="Multiple" sel_procedure="AC_SEL_6080060_ALLO_ACC" :filter_paras="[
                                this.mstData.PK,
                                this.txtAccountCode,
                            ]" upd_procedure="AC_UPD_6080060_ALLO_ACC" :update_paras="[
                                'PK',
                                'TAC_ALLEXPH_PK',
                                'SEQ',
                                'PL_CD',
                                'PL_NM',
                                'TAC_ABPL_PK',
                                'AC_CD',
                                'AC_NM',
                                'TAC_ABACCTCODE_PK',
                                'CRITARIE',
                                'RATIO',
                                'TYPE',
                                'PL_GROUP',
                                ]" :auto_load="false" @is_process="isProcessing = $event" @cellClick="onCellClickACC" />
                    <!-- show  grid tabAllocateCostGrp-->
                    <DataGridView v-show="selectedTab == 'tabAllocateCostGrp'" ref="grdGroup" :max_height="limitHeight_GRP" :header="AlloCostGrpHeaders" select_mode="Multiple" sel_procedure="AC_SEL_6080060_ALLO_GRP" :filter_paras="[
                                this.mstData.PK,
                                this.txtGroup,
                            ]" upd_procedure="AC_UPD_6080060_ALLO_GRP" :update_paras="[
                                'PK',
                                'TAC_ALLEXPH_PK',
                                'SEQ',
                                'PL_CD',
                                'PL_NM',
                                'TAC_ABPL_PK',
                                'CODE_TYPE_ID',
                                'CODE_TYPE_NM',
                                'TAC_CODE_GROUP_PK',
                                'CRITARIE',
                                'RATIO',
                                'TYPE',
                                'PL_GROUP',
                                ]" :auto_load="false" @is_process="isProcessing = $event" @cellClick="onCellClickGRP" />
                </v-row>
                <!-- show  tabAllocateACCD-->
                <v-row dense v-show="selectedTab == 'tabAllocateACCD'">
                    <v-col cols="12" align="right">
                        <div class="d-flex justify-end">
                            <BaseButton icon_type="new" :btn_text="$t('new')" @onclick="onClickButtonAccDTL('btnAddNewAccDTL')" :disabled="isProcessing" />
                            <BaseButton icon_type="save" :btn_text="$t('save')" @onclick="onClickButtonAccDTL('btnSaveAccDTL')" :disabled="isProcessing" />
                            <BaseButton icon_type="delete" :btn_text="$t('delete')" @onclick="onClickButtonAccDTL('btnDeleteAccDTL')" :disabled="isProcessing" />
                        </div>
                    </v-col>
                </v-row>
                <!-- show  tabAllocateCostGrp-->
                <v-row dense v-show="selectedTab == 'tabAllocateCostGrp'">
                    <v-col cols="12" align="right">
                        <div class="d-flex justify-end">
                            <BaseButton icon_type="new" :btn_text="$t('new')" @onclick="onClickButtonGrpDTL('btnAddNewGrpDTL')" :disabled="isProcessing" />
                            <BaseButton icon_type="save" :btn_text="$t('save')" @onclick="onClickButtonGrpDTL('btnSaveGrpDTL')" :disabled="isProcessing" />
                            <BaseButton icon_type="delete" :btn_text="$t('delete')" @onclick="onClickButtonGrpDTL('btnDeleteGrpDTL')" :disabled="isProcessing" />
                        </div>
                    </v-col>
                </v-row>
                <v-row class="pl-5 pt-5 pr-5">
                    <!-- show  tabAllocateACCD-->
                    <DataGridView v-show="selectedTab == 'tabAllocateACCD'" ref="grdAccDTL" :max_height="limitHeight_ACC * 0.6 + 80" :header="AlloAccHeaders_DTL" sel_procedure="AC_SEL_6080060_ACC_DTL" :filter_paras="[
                                this.grdACC_PK
                            ]" upd_procedure="AC_UPD_6080060_ACC_DTL" :update_paras="[
                                'PK',
                                'TAC_ALLEXPH1_PK',
                                'SEQ',
                                'PL_CD',
                                'PL_NM',
                                'TAC_ABPL_PK',
                                'AC_CD',
                                'AC_NM',
                                'TAC_ABACCTCODE_PK',
                                'RATIO',
                                'QTY',
                                'AMOUNT',
                                'TIMES',
                                ]" select_mode="MultipleHideBox" :auto_load="false" @is_process="isProcessing = $event" @cellDblClick="openDialogACCDTL" @row-updated='onChangGridACCDTL' />
                    <!-- show  tabAllocateCostGrp-->
                    <DataGridView v-show="selectedTab == 'tabAllocateCostGrp'" ref="grdGroupDTL" :max_height="limitHeight_GRP / 2 + 80" :header="AlloCostHeaders_DTL" sel_procedure="AC_SEL_6080060_GRP_DTL" :filter_paras="[
                                this.grdGRP_PK
                            ]" upd_procedure="AC_UPD_6080060_GRP_DTL" :update_paras="[
                                'PK',
                                'TAC_ALLEXPH1_GRP_PK',
                                'SEQ',
                                'PL_CD',
                                'PL_NM',
                                'TAC_ABPL_PK',
                                'CODE_TYPE_ID',
                                'CODE_TYPE_NM',
                                'TAC_CODE_GROUP_PK',
                                'RATIO',
                                'QTY',
                                'AMOUNT',
                                'TIMES',
                                ]" select_mode="MultipleHideBox" :auto_load="false" @is_process="isProcessing = $event" @cellDblClick="openDialogGRPDTL" @row-updated='onChangGridGRPDTL' />
                </v-row>
            </v-card>
        </v-col>
    </v-row>
    <alert-dialog ref="alertDialog"></alert-dialog>
    <confirm-dialog ref="refConfirmDialog" @onConfirm="confirmMaster"></confirm-dialog>
    <confirm-dialog ref="refConfirmACCDTLRatio" @onConfirm="confirmACCDTLRatio"></confirm-dialog>
    <confirm-dialog ref="refConfirmGRPDTLRatio" @onConfirm="confirmGRPDTLRatio"></confirm-dialog>
    <!-- <cost-center-dialog ref="refPLCenterACCDTL" :companyPK="user.TCO_COMPANY_PK" @returnData="callBackPLCenterACCDTL"></cost-center-dialog> 
        <cost-center-dialog ref="refPLCenterGRPDTL" :companyPK="user.TCO_COMPANY_PK" @returnData="callBackPLCenterGRPDTL"></cost-center-dialog> -->
    <cost-center-dialog ref="refPLCenterDialog" :companyPK="user.TCO_COMPANY_PK" @returnData="mappingPlCenter"></cost-center-dialog>
    <account-dialog ref="accountDialog" @returnAccountInfo="handleReturnedAccCode" :multiSelectMode="multiSelectMode" />
    <code-group-dialog ref="refCodeGroup" :companyPK="l_tco_company_pk" :p_pk="l_tac_allexph_pk" @returnCodeGroupDialog="mappingCodeGroup" :multiSelectMode="multiSelectMode"></code-group-dialog>
</v-container>
</template>

<!-- ================================================================= END DESIGN LAYOUT & BEGIN SCRIPT ========================================================================= --> 

<script>
/*==================================================================== BEGIN IMPORT COMPONENT ======================================================================================*/
import ConfirmDialog from "@/components/dialog/ConfirmDialog";
import AlertDialog from "@/components/dialog/AlertDialog";
import DatePicker from '@/components/control/DatePicker';
import DateControl from '@/components/control/DateControl';
import NumberControl from '@/components/control/NumberControl.vue';
import AccountDialog from "@/components/dialog/AccountDialog";
import CostCenterDialog from '@/components/dialog/CostCenterDialog';
import CodeGroupDialog from '@/components/dialog/CodeGroupDialog';
import HRImport from '@/components/part/10/controls/hr_import.vue';
/*==================================================================== END IMPORT COMPONENT & BEGIN export default==================================================================*/
export default {
    /*############### DEFAULT #######################*/
    layout: "default",
    middleware: "user",
    /*############### components ####################*/
    components: {
        ConfirmDialog,
        AlertDialog,
        DatePicker,
        DateControl,
        NumberControl,
        AccountDialog,
        CostCenterDialog,
        'code-group-dialog': CodeGroupDialog,
        'hr-import': HRImport,
    },
    /*############### data ##########################*/
    data: () =>
        ({
            //Grid left
            sel_Company: "",
            cbo_Company: [],
            txtPl_CodeName: "",
            txtAllocate: "",
            activeYN: "Y",
            from_month: "",
            to_month: "",

            //Grid right master
            cbo_Company1: [],
            typeTypeGroup: [],
            mstData: {},
            mstParas: [],
            typeCriteriaGrp: [],
            lstCriteriaGrp: "",
            typeCriteria: [],
            lstCriteria: "",
            showGridMaster: false,
            myIcon: 'mdi-arrow-down-bold-box-outline',
            //tab
            selectedTab: undefined,
            txtAccountCode: "",
            txtGroup: "",
            //grid ACC
            grdACC_PK: null,
            selectedDatasACC: null,
            grdGRP_PK: null,
            selectedDatasGRP: null,
            l_tco_company_pk: 0,
            l_tac_allexph_pk: 0,
            multiSelectMode: true,
            action: '',
            actionPL: '',
            //import
            imp_validate: "",
            imp_add_param: [],

        }),
    /*############### created #######################*/
    async created() {
        this.getListCodes();
        this.initPara();
        this.initMasterData();
    },
    /*############### watch ######################*/
    watch: {
        txtAccountCode(val) {
            if (!val) {
                this.TAC_ABACCTCODE_PK = "";
                this.txtAccountCode = '';
            }
        },
        sel_Company(val) {
            this.l_tco_company_pk = val;
            this.imp_add_param = [val];
        },
    },
    /*############### computed ######################*/
    computed: {
        user() {
            return this.$store.getters["auth/user"]
        },
        limitHeight() {
            return this.windowHeight - 330
        },
        limitHeight_ACC() {
            return this.windowHeight - 650
        },
        limitHeight_GRP() {
            return this.windowHeight - 650
        },
        AlloAccHeaders() {
            if (this.headers) return this.headers;
            return [{
                    dataField: "PK",
                    caption: this.$t("pk"),
                    allowEditing: false
                },
                {
                    dataField: "SEQ",
                    caption: this.$t("seq"),
                    width: "30",
                    allowEditing: false
                },
                {
                    dataField: "PL_CD",
                    caption: this.$t("pl_code"),
                    width: "80",
                    allowEditing: true
                },
                {
                    dataField: "PL_NM",
                    caption: this.$t("pl_name"),
                    width: "130",
                    allowEditing: true
                },
                {
                    dataField: "AC_CD",
                    caption: this.$t("acc_cd"),
                    width: "80",
                    allowEditing: true
                },
                {
                    dataField: "AC_NM",
                    caption: this.$t("acc_nm"),
                    width: "130",
                    allowEditing: true
                },
                {
                    dataField: "CRITARIE",
                    caption: this.$t("allo_crt"),
                    width: "120",
                    lookup: {
                        dataSource: this.typeCriteria,
                        displayExpr: 'NAME',
                        valueExpr: 'CODE'
                    },
                    allowEditing: true
                },
                {
                    dataField: "RATIO",
                    caption: this.$t("ratio"),
                    width: "50",
                    allowEditing: true
                },
                {
                    dataField: "TYPE",
                    caption: this.$t("type"),
                    width: "80",
                    allowEditing: true
                },
                {
                    dataField: "PL_GROUP",
                    caption: this.$t("acc_crt_grp"),
                    width: "120",
                    allowEditing: true,
                    lookup: {
                        dataSource: this.typeCriteriaGrp,
                        displayExpr: 'NAME',
                        valueExpr: 'CODE'
                    },
                },
            ];
        },
        AlloAccHeaders_DTL() {
            return [{
                    dataField: "SEQ",
                    caption: this.$t('seq'),
                    width: 100,
                    allowEditing: false
                },
                {
                    dataField: "PL_CD",
                    caption: this.$t("pl_code"),
                    width: "120",
                    allowEditing: false
                },
                {
                    dataField: "PL_NM",
                    caption: this.$t("pl_name"),
                    width: "130",
                    allowEditing: false
                },
                {
                    dataField: "AC_CD",
                    caption: this.$t("acc_cd"),
                    width: "100",
                    allowEditing: false
                },
                {
                    dataField: "AC_NM",
                    caption: this.$t("acc_nm"),
                    width: "130",
                    allowEditing: false
                },
                {
                    dataField: "RATIO",
                    caption: this.$t('index'),
                    width: 100,
                    allowEditing: true
                },
                // { dataField: "QTY", caption: this.$t('qty'), width: 100, allowEditing: false },
                // { dataField: "AMOUNT", caption: this.$t('amount'), width: 100, allowEditing: false },
                {
                    dataField: "TIMES",
                    caption: this.$t('times'),
                    allowEditing: true
                },
            ]
        },
        AlloCostGrpHeaders() {
            if (this.headers) return this.headers;
            return [{
                    dataField: "PK",
                    caption: this.$t("pk"),
                    allowEditing: false,
                    width: "0"
                },
                {
                    dataField: "SEQ",
                    caption: this.$t("seq"),
                    width: "80",
                    allowEditing: false
                },
                {
                    dataField: "PL_CD",
                    caption: this.$t("pl_code"),
                    width: "120",
                    allowEditing: false
                },
                {
                    dataField: "PL_NM",
                    caption: this.$t("pl_name"),
                    width: "130",
                    allowEditing: false
                },
                {
                    dataField: "CODE_TYPE_ID",
                    caption: this.$t("code_type_id"),
                    width: "100",
                    allowEditing: false
                },
                {
                    dataField: "CODE_TYPE_NM",
                    caption: this.$t("code_type_name"),
                    width: "130",
                    allowEditing: false
                },
                {
                    dataField: "CRITARIE",
                    caption: this.$t("allo_crt"),
                    width: "120",
                    lookup: {
                        dataSource: this.typeCriteria,
                        displayExpr: 'NAME',
                        valueExpr: 'CODE'
                    },
                    allowEditing: true
                },
                {
                    dataField: "RATIO",
                    caption: this.$t("ratio"),
                    width: "100",
                    allowEditing: true
                },
                {
                    dataField: "TYPE",
                    caption: this.$t("type"),
                    width: "80",
                    allowEditing: true
                },
                {
                    dataField: "PL_GROUP",
                    caption: this.$t("acc_crt_grp"),
                    width: "120",
                    allowEditing: true,
                    lookup: {
                        dataSource: this.typeCriteriaGrp,
                        displayExpr: 'NAME',
                        valueExpr: 'CODE'
                    },
                },
            ];
        },
        AlloCostHeaders_DTL() {
            return [{
                    dataField: "SEQ",
                    caption: this.$t('seq'),
                    width: 100,
                    allowEditing: false,
                    width: "0"
                },
                {
                    dataField: "PL_CD",
                    caption: this.$t("pl_code"),
                    width: "120",
                    allowEditing: false
                },
                {
                    dataField: "PL_NM",
                    caption: this.$t("pl_name"),
                    width: "130",
                    allowEditing: false
                },
                {
                    dataField: "CODE_TYPE_ID",
                    caption: this.$t("code_type_cd"),
                    width: "100",
                    allowEditing: false
                },
                {
                    dataField: "CODE_TYPE_NM",
                    caption: this.$t("code_type_nm"),
                    width: "130",
                    allowEditing: false
                },
                {
                    dataField: "RATIO",
                    caption: this.$t('ratio'),
                    width: 100,
                    allowEditing: true
                },
                // { dataField: "QTY", caption: this.$t('qty'), width: 100, allowEditing: false },
                // { dataField: "AMOUNT", caption: this.$t('amount'), width: 100, allowEditing: false },
                {
                    dataField: "TIME",
                    caption: this.$t('times'),
                    allowEditing: true
                },
            ]
        },
    },
    /*############### mounted #######################*/
    mounted() {
        this.sel_Company = this.user.TCO_COMPANY_PK;
        //this.mstData.TCO_COMPANY_PK = this.user.TCO_COMPANY_PK; 
    },
    /*############### methods #######################*/
    methods: {
        async getListCodes() {
            const dso = {
                type: "list",
                selpro: "SYS_SEL_LIST_COMPANY",
                para: [this.user.PK]
            };
            const result = await this._dsoCall(dso, "select", false);
            if (result) {
                this.cbo_Company = result;
                this.cbo_Company1 = result;
                this.sel_Company  = this.cbo_Company[0].PK;
            } else {
                this.cbo_Company = [];
                this.cbo_Company1 = [];
                this.sel_Company  = "";
            }

            const commoncode = await this._getCommonCode2(
                ["A1400002", "ACT00002", "ACAB00340"],
                this.sel_Company
            );
            this.typeCriteria = commoncode[0];
            this.typeCriteria.forEach(e => {
                this.mstData.CRITERIA_UNIT = e.VAL2;
            });

            this.typeTypeGroup = commoncode[1];
            this.typeCriteriaGrp = commoncode[2];
        },
        async getLeftData() {
            this.$refs.grdMstLeft.loadData();
        },
        onRowPrepared(e) {
            if (e.rowType == "data") {
                e.rowElement.style.backgroundColor = e.data.COLOR_CD;
            } else if (e.rowType == "header") {
                e.rowElement.classList.add("primary-gradient");
            }
        },
        openPlCenter() {
            this.actionPL = '';
            this.$refs.refPLCenterDialog.dialogIsShow = true;
        },
        async mappingPlCenter(item) {
            if (this.actionPL == 'ACCDTL') {
                this.$refs.grdAccDTL.setCellValue(
                    "PL_CD",
                    item.CODE,
                    this.itemClickRow.data.PK
                );
                this.$refs.grdAccDTL.setCellValue(
                    "PL_NM",
                    item.NAME,
                    this.itemClickRow.data.PK
                );
                this.$refs.grdAccDTL.setCellValue(
                    "TAC_ABPL_PK",
                    item.PK,
                    this.itemClickRow.data.PK
                );
                this.$refs.grdAccDTL.setValueColumnIfNull("TAC_ABPL_PK", item.PK);
                this.$refs.grdAccDTL.setValueColumnIfNull("PL_CD", item.CODE);
                this.$refs.grdAccDTL.setValueColumnIfNull("PL_NM", item.NAME);
            } else if (this.actionPL == 'GRPDTL') {
                this.$refs.grdGroupDTL.setCellValue(
                    "PL_CD",
                    item.CODE,
                    this.itemClickRow.data.PK
                );
                this.$refs.grdGroupDTL.setCellValue(
                    "PL_NM",
                    item.NAME,
                    this.itemClickRow.data.PK
                );
                this.$refs.grdGroupDTL.setCellValue(
                    "TAC_ABPL_PK",
                    item.PK,
                    this.itemClickRow.data.PK
                );
                this.$refs.grdGroupDTL.setValueColumnIfNull("TAC_ABPL_PK", item.PK);
                this.$refs.grdGroupDTL.setValueColumnIfNull("PL_CD", item.CODE);
                this.$refs.grdGroupDTL.setValueColumnIfNull("PL_NM", item.NAME);
            } else {
                this.mstData.PL_CD = item.NAME;
                this.mstData.CODE = item.CODE;
                this.mstData.NAME = item.NAME;
                this.mstData.TAC_ABPL_PK = item.PK;

                for (let i = 0; i < this.$refs.grdAcc.getDataSource().length; i++) {
                    var l_data = this.$refs.grdAcc.getDataSource()[i];
                    if (l_data.TAC_ALLOCATE_SLIP_M_PK == this.l_TAC_ALLOCATE_SLIP_M_PK) {
                        l_data.TAC_ABPL_PK = item.PK;
                        l_data.PL_CD = item.CODE;
                        l_data.PL_NM = item.NAME;
                        l_data._rowstatus = l_data.PK == '' ? 'i' : 'u';
                        let grdAcc = this.$refs.grdAcc.getControl();
                        await grdAcc.instance.saveEditData();
                    }
                }
                for (let i = 0; i < this.$refs.grdGroup.getDataSource().length; i++) {
                    var l_data = this.$refs.grdGroup.getDataSource()[i];
                    if (l_data.TAC_ALLOCATE_SLIP_M_PK == this.l_TAC_ALLOCATE_SLIP_M_PK) {
                        l_data.TAC_ABPL_PK = item.PK;
                        l_data.PL_CD = item.CODE;
                        l_data.PL_NM = item.NAME;
                        l_data._rowstatus = l_data.PK == '' ? 'i' : 'u';
                        let grdGroup = this.$refs.grdGroup.getControl();
                        await grdGroup.instance.saveEditData();
                    }
                }
            }
        },
        onClearPL() {
            this.mstData.PL_CD = '';
            this.mstData.TAC_ABPL_PK = '';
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
                this.limitHeightGridDetails = this.windowHeight - (450 + this.decreaseHeight);
            else this.limitHeightGridDetails = this.windowHeight - 450;
        },
        async onClickButtonMST(obj) {
            switch (obj) {
                case 'btnAddNewMaster':
                    this.initMasterData();
                    await this.$refs.grdAcc.Clear();
                    await this.$refs.grdGroup.Clear();
                    await this.$refs.grdAccDTL.Clear();
                    await this.$refs.grdGroupDTL.Clear();
                    break;
                case 'btnSaveMaster':
                    if (this.mstData._rowstatus != "i" && this.mstData._rowstatus != "d") {
                        this.mstData._rowstatus = "u";
                        this.$refs.grdAcc.saveData();
                        this.$refs.grdGroup.saveData();
                    }
                    const dso = {
                        type: "control",
                        selpro: "AC_SEL_6080060_ALLO_MST",
                        updpro: "AC_UPD_6080060_ALLO_MST",
                        para: [this.mstData.PK],
                        elname: this.mstParas,
                        data: this.mstData,
                    };
                    let row = await this._dsoCall(dso, "update", true);
                    if (row) {
                        this.mstData = {
                            ...row
                        };
                        await this.$refs.grdMstLeft.loadData();
                    }
                    break;
                case 'btnDeleteMaster':
                    if (!this.mstData.PK) {
                        return this.showNotification(
                            "warning",
                            this.$t("please_save_data_firstly"),
                            "",
                            5000
                        );
                    }
                    this.action = "delete";
                    this.$refs.refConfirmDialog.showConfirm(this.$t("do_you_want_delete_this_slip"));
                    break;
                case 'btnCopyMaster':
                    if (!this.mstData.PK) {
                        return this.showNotification(
                            "warning",
                            this.$t("please_save_data_firstly"),
                            "",
                            5000
                        );
                    }
                    this.action = "copy";
                    this.$refs.refConfirmDialog.showConfirm(this.$t("do_you_want_copy_this_slip"));
                    break;
            }
        },
        async confirmMaster() {
            if (this.action == "delete") {
                this.mstData._rowstatus = "d";
                const dso = {
                    type: "control",
                    selpro: "AC_SEL_6080060_ALLO_MST",
                    updpro: "AC_UPD_6080060_ALLO_MST",
                    para: [this.mstData.PK],
                    elname: this.mstParas,
                    data: this.mstData,
                };
                let row = await this._dsoCall(dso, "update", false);
                this.initMasterData();
                await this.$refs.grdMstLeft.loadData();

            } else if (this.action == "copy") {
                const dso = {
                    type: "process",
                    updpro: "AC_PRO_6080060_MST_COPY",
                    para: [this.mstData.PK]
                };
                const result = await this._dsoCall(dso, "process", false);
                if (result != undefined && result && result[0].PK > 0) {
                    this.showNotification(
                        "success",
                        this.$t("copy_sucessfull"),
                        "",
                        5000
                    );
                    this.searchMaster(result[0].PK);
                }
            }
        },
        async onCellClickGridLeft(item) {
            await this.searchMaster(item.PK);
            this.l_tac_allexph_pk = item.PK;
        },
        async searchMaster(p_tac_bg_inforh_pk) {
            const dso = {
                type: "control",
                selpro: "AC_SEL_6080060_ALLO_MST",
                para: [p_tac_bg_inforh_pk],
            };
            let row = await this._dsoCall(dso, "select", false);
            if (row) {
                this.mstData = {
                    ...row
                };
                await this.$refs.grdAcc.loadData([p_tac_bg_inforh_pk, this.txtAccountCode]);
                await this.$refs.grdGroup.loadData([p_tac_bg_inforh_pk, this.txtGroup]);
                await this.$refs.grdAccDTL.Clear();
                this.grdACC_PK = null;
                this.grdGRP_PK = null;
                // await this.$refs.grdGroupDTL.Clear();
            }
        },
        //   show  grid  tabAllocateACCD
        async onClickButtonACC(obj) {
            switch (obj) {
                case 'btnAddNewACC':
                    if (this.mstData.PK == 0 || this.mstData.PK == '' || this.mstData.PK == 'null') {
                        return this.showNotification(
                            "warning",
                            this.$t("PLS_CHOOSE_ONE_ROW_MASTER"),
                            "",
                            1000
                        );
                    }
                    this.multiSelectMode = true;
                    this.$refs.accountDialog.dialogIsShow = true;

                    break;
                case 'btnSaveACC':
                    this.onClickButtonMST('btnSaveMaster');
                    // this.$refs.grdAcc.saveData();
                    break;
                case 'btnDeleteACC':
                    this.$refs.grdAcc.deleteRows();
                    break;
            }
        },
        handleReturnedAccCode(item) {
            for (var i = 0; i < item.length; i++) {
                this.$refs.grdAcc.addRowStruct({
                    PK: '',
                    SEQ: this.$refs.grdAcc.getDataSource().length + 1,
                    TAC_ABACCTCODE_PK: item[i].PK,
                    AC_CD: item[i].AC_CD,
                    AC_NM: item[i].AC_NM,
                    TAC_ABPL_PK: this.mstData.TAC_ABPL_PK,
                    PL_CD: this.mstData.CODE,
                    PL_NM: this.mstData.NAME,
                    RATIO: 100,
                    TYPE: '',
                    TAC_ALLEXPH_PK: this.mstData.PK,
                });
            }
        },
        //   show  grid  tabAllocateACCD Detail
        async onClickButtonAccDTL(obj) {
            switch (obj) {
                case 'btnAddNewAccDTL':
                    console.log(this.grdACC_PK)
                    if (this.grdACC_PK == 0 || this.grdACC_PK == '' || this.grdACC_PK == null) {
                        return this.showNotification(
                            "warning",
                            this.$t("PLS_CHOOSE_ONE_ROW_GRID_ACCOUNT"),
                            "",
                            1000
                        );
                    }
                    this.$refs.grdAccDTL.reRender();
                    this.$refs.grdAccDTL.addRowStruct({
                        PK: "",
                        SEQ: this.$refs.grdAccDTL.getDataSource().length + 1,
                        PL_CD: "",
                        PL_NM: "",
                        AC_CD: this.selectedDatasACC.data.AC_CD,
                        AC_NM: this.selectedDatasACC.data.AC_NM,
                        TAC_ABACCTCODE_PK: this.selectedDatasACC.data.TAC_ABACCTCODE_PK,
                        RATIO: 0,
                        U_PRICE: 0,
                        QTY: 0,
                        TAC_ALLEXPH1_PK: this.selectedDatasACC.data.PK,
                    });

                    break;
                case 'btnSaveAccDTL':
                    this.$refs.grdAccDTL.saveData();
                    break;
                case 'btnDeleteAccDTL':
                    this.$refs.grdAccDTL.deleteRows();
                    break;
            }
        },
        //   show  grid tabAllocateCostGrp 
        async onClickButtonGRP(obj) {
            switch (obj) {
                case 'btnAddNewGRP':
                    if (this.mstData.PK == 0 || this.mstData.PK == '' || this.mstData.PK == 'null') {
                        return this.showNotification(
                            "warning",
                            this.$t("PLS_CHOOSE_ONE_ROW_MASTER"),
                            "",
                            1000
                        );
                    }
                    this.$refs.grdGroup.reRender();
                    this.$refs.refCodeGroup.dialogIsShow = true;

                    break;
                case 'btnSaveGRP':
                    this.$refs.grdGroup.saveData();
                    break;
                case 'btnDeleteGRP':
                    this.$refs.grdGroup.deleteRows();
                    break;
            }
        },
        //grid new cost grp
        mappingCodeGroup(item) {
            for (var i = 0; i < item.length; i++) {
                this.$refs.grdGroup.addRowStruct({
                    PK: '',
                    SEQ: this.$refs.grdGroup.getDataSource().length + 1,
                    TAC_CODE_GROUP_PK: item[i].PK,
                    CODE_TYPE_ID: item[i].CODE_TYPE_ID,
                    CODE_TYPE_NM: item[i].CODE_TYPE_NM,
                    TAC_ABPL_PK: this.mstData.TAC_ABPL_PK,
                    PL_CD: this.mstData.CODE,
                    PL_NM: this.mstData.NAME,
                    RATIO: 100,
                    TYPE: '',
                    TAC_ALLEXPH_PK: this.mstData.PK,
                });
            }
        },
        //   show  grid tabAllocateCostGrp detail
        async onClickButtonGrpDTL(obj) {
            switch (obj) {
                case 'btnAddNewGrpDTL':
                    console.log(this.grdGRP_PK)
                    if (this.grdGRP_PK == 0 || this.grdGRP_PK == '' || this.grdGRP_PK == null) {
                        return this.showNotification(
                            "warning",
                            this.$t("PLS_CHOOSE_ONE_ROW_GRID_COST_GROUP"),
                            "",
                            1000
                        );
                    }
                    this.$refs.grdGroupDTL.reRender();
                    this.$refs.grdGroupDTL.addRowStruct({
                        PK: "",
                        SEQ: this.$refs.grdGroupDTL.getDataSource().length + 1,
                        PL_CD: "",
                        PL_NM: "",
                        CODE_TYPE_ID: this.selectedDatasGRP.data.CODE_TYPE_ID,
                        CODE_TYPE_NM: this.selectedDatasGRP.data.CODE_TYPE_NM,
                        TAC_CODE_GROUP_PK: this.selectedDatasGRP.data.TAC_CODE_GROUP_PK,
                        RATIO: 0,
                        U_PRICE: 0,
                        QTY: 0,
                        TAC_ALLEXPH1_GRP_PK: this.selectedDatasGRP.data.PK,
                    });

                    break;
                case 'btnSaveGrpDTL':
                    this.$refs.grdGroupDTL.saveData();
                    break;
                case 'btnDeleteGrpDTL':
                    this.$refs.grdGroupDTL.deleteRows();
                    break;
            }
        },
        /*-------openDialog ---------------*/
        //PL gird acc detail
        openDialogACCDTL(row) {
            console.log(row)
            this.itemClickRow = row;
            if (row.column.dataField == "PL_CD" || row.column.dataField == "PL_NM") {
                this.actionPL = 'ACCDTL'
                this.$refs.refPLCenterDialog.dialogIsShow = true;
                // this.$refs.refPLCenterACCDTL.dialogIsShow = true;
                this.selectedRow = {
                    ...row
                };
            }
        },
        onCellClickACC(row) {
            this.grdACC_PK = row.data.PK;
            this.selectedDatasACC = {
                ...row
            }; //item.data;
            this.$refs.grdAccDTL.loadData();
        },
        async onChangGridACCDTL(row, colName) {
            this.cellDblClickGrdACCDetail = row;
            let total_ratio = this.$refs.grdAccDTL.getDataSource();
            let l_ratio = 0;
            for (let i = 0; i < this.$refs.grdAccDTL.getDataSource().length; i++) {
                l_ratio = l_ratio + Number(total_ratio[i].RATIO);
                console.log(l_ratio);
                if (l_ratio > 100) {
                    this.$refs.refConfirmACCDTLRatio.showConfirm(this.$t("INDEX_CAN_NOT_LARGE_THAN_100_PERCENT"));
                }
            }
        },
        async confirmACCDTLRatio() {
            this.cellDblClickGrdACCDetail.data.RATIO = 0;
            return;
        },
        //PL gird cost group detail
        openDialogGRPDTL(row) {
            console.log(row)
            this.itemClickRow = row;
            if (row.column.dataField == "PL_CD" || row.column.dataField == "PL_NM") {
                this.actionPL = 'GRPDTL'
                this.$refs.refPLCenterDialog.dialogIsShow = true;
                // this.$refs.refPLCenterGRPDTL.dialogIsShow = true;
                this.selectedRow = {
                    ...row
                };
            }
        },
        onCellClickGRP(row) {
            this.grdGRP_PK = row.data.PK;
            this.selectedDatasGRP = {
                ...row
            }; //item.data; 
            this.$refs.grdGroupDTL.loadData();
            console.log(row);
        },
        // grid cost gorup detail
        async onChangGridGRPDTL(row, colName) {
            this.cellDblClickGrdDetail = row;
            let total_ratio = this.$refs.grdGroupDTL.getDataSource();
            let l_ratio = 0;
            for (let i = 0; i < this.$refs.grdGroupDTL.getDataSource().length; i++) {
                l_ratio = l_ratio + Number(total_ratio[i].RATIO);
                console.log(l_ratio);
                if (l_ratio > 100) {
                    this.$refs.refConfirmGRPDTLRatio.showConfirm(this.$t("INDEX_CAN_NOT_LARGE_THAN_100_PERCENT"));
                }
            }
        },
        async confirmGRPDTLRatio() {
            this.cellDblClickGrdDetail.data.RATIO = 0;
            return;
        },
        onFill(obj) {
            // const userIdx = this.dataList.findIndex( x => x.PK === this.selectList.PK);
            let userIdxAcc = this.$refs.grdAcc.getDataSource().findIndex((d) => d["PK"] == this.grdACC_PK);
            let userIdxGrp = this.$refs.grdGroup.getDataSource().findIndex((d) => d["PK"] == this.grdGRP_PK);
            switch (obj) {
                case "allo_crt":
                    if (userIdxAcc > -1) {
                        this.$refs.grdAcc.setCellSelected("CRITARIE", this.lstCriteria)
                    } else if (userIdxGrp > -1) {
                        this.$refs.grdGroup.setCellSelected("CRITARIE", this.lstCriteria)
                    }
                    break;
                case "allo_crt_grp":
                    if (userIdxAcc > -1) {
                        this.$refs.grdAcc.setCellSelected("PL_GROUP", this.lstCriteriaGrp)
                    } else if (userIdxGrp > -1) {
                        this.$refs.grdGroup.setCellSelected("PL_GROUP", this.lstCriteriaGrp)
                    }
                    break;
            }
        },
        //Master
        initPara() {
            this.mstParas = [
                "_rowstatus",
                "PK",
                "TCO_COMPANY_PK",
                "TYPE_GROUP",
                "PL_CD",
                "TAC_ABPL_PK",
                "ALLEXP_ID",
                "ALLEXP_NM",
                "STD_YM",
                "EDT_YM",
                "ACTIVE_YN",
            ];
        },
        initMasterData() {
            this.mstData = {
                _rowstatus: "i",
                PK: "",
                TCO_COMPANY_PK: this.mstData.TCO_COMPANY_PK,
                TYPE_GROUP: this.mstData.TYPE_GROUP,
                PL_CD: "",
                TAC_ABPL_PK: "",
                ALLEXP_ID: "",
                ALLEXP_NM: "",
                STD_YM: "",
                EDT_YM: "",
                ACTIVE_YN: "Y",
                CRT_BY: this.user.USER_ID,
            };
        },
    }
};
/*==================================================================== END export default  ========================================================================================*/
</script>
<!-- ================================================================= END SCRIPT  ============================================================================================== -->
