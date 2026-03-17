<!-- ================================================================= BEGIN DESIGN LAYOUT======================================================================================= -->
<template>
<v-container fluid class="pa-0" v-resize="onResize">
    <v-row dense class="pt-1">
        <v-col v-show="show_left" :cols="cols_left">
            <v-row dense>
                <v-col cols="12">
                    <v-card>
                        <v-row dense class="pl-1 pr-1 pt-1">
                            <v-col cols="12">
                                <BaseSelect :label="$t('company')" v-model="sel_Company" :lstData="cbo_Company" item-text="TEXT" item-value="PK" />
                            </v-col>
                            <v-col cols="12">
                                <BaseSelect :label="$t('biz_place')" v-model="sel_BizPlace" :lstData="cbo_BizPlace" item-text="TEXT" item-value="PK" />
                            </v-col>
                        </v-row>
                        <v-row dense class="pl-1 pr-1 pb-1">
                            <v-col cols="4">
                                <BaseDatePicker :label="$t('month_fr')" v-model="dt_MonthFr" month />
                            </v-col>
                            <v-col cols="4">
                                <BaseDatePicker :label="$t('month_to')" v-model="dt_MonthTo" month default />
                            </v-col>
                            <v-spacer />
                            <div class="d-flex">
                                <BaseButton icon_type="search" :btn_text="$t('search')" :disabled="isProcessing" @onclick="onClick('SEARCH_LEFT')" />
                            </div>
                        </v-row>
                    </v-card>
                </v-col>
            </v-row>
            <v-row dense>
                <v-col cols="12" class="pa-1">
                    <DataGridView ref="grdDataLeft" :max_height="limitHeight-30" select_mode="Single" @is_process="isProcessing=$event" :header="[
                                            {  dataField: 'STD_YYMM_NM',         caption: this.$t('month') ,      allowEditing: false,  fixed:'true'  },
                                            {  dataField: 'SLIP_NO',             caption: this.$t('slip_no') ,    allowEditing: false,  fixed:'true'  }, 
                                            {  dataField: 'TR_STATUS_NM',        caption: this.$t('status') ,     allowEditing: false },
                                            {  dataField: 'REMARK',              caption: this.$t('remarks') ,    allowEditing: false, width:180  },
                                            {  dataField: 'PL_CDNM',             caption: this.$t('biz_center') , allowEditing: false}
                                        ]" @cellClick="oncellClick_grdDataLeft" sel_procedure="AC_SEL_6085110_01_LIST_NOCACHE" :filter_paras="[sel_Company, sel_BizPlace, dt_MonthFr, dt_MonthTo]" />
                </v-col>
            </v-row>
        </v-col>
        <v-col :cols="12 - cols_left">
            <v-row dense>
                <v-col cols="12">
                    <v-card>
                        <v-row dense class="pr-2">
                            <BaseButton :icon_type="btnIconType" :disabled="isProcessing" btn_type='icon' @onclick="toggleLeft" />
                            <v-spacer />
                            <div class="d-flex">
                                <BaseButton icon_type="process" :btn_text="$t('process')" :disabled="btnProcess" @onclick="onClick('PROCESS1')" />
                                <BaseButton icon_type="cancel" :btn_text="$t('release')" :disabled="btnUnProcess" @onclick="onClick('UNPROCESS')" />
                                <BaseButton icon_type="submit" :btn_text="$t('make_slip')" :disabled="btnMakeSlip" @onclick="onClick('MAKE_SLIP')" />
                                <BaseButton icon_type="cancel" :btn_text="$t('cancel_slip')" :disabled="btnCancelSlip" @onclick="onClick('CANCEL_SLIP')" />
                            </div>
                        </v-row>
                        <v-row dense class="pl-2 pr-2 pt-1">
                            <v-col cols="2">
                                <BaseSelect :label="$t('company')" v-model="sel_CompanyPro" :lstData="cbo_Company" item-text="TEXT" item-value="PK" />
                            </v-col>
                            <v-col cols="2">
                                <BaseSelect :label="$t('biz_place')" v-model="sel_BizPlacePro" :lstData="cbo_BizPlace" item-text="TEXT" item-value="PK" />
                            </v-col>
                            <v-col cols="2">
                                <BaseSelect :label="$t('biz_center')" v-model="sel_BizCenterPro" :lstData="cbo_BizCenter" item-text="NAME" item-value="PK" />
                            </v-col>
                            <v-col cols="2">
                                <BaseDatePicker :label="$t('month')" v-model="dt_MonthPro" month default />
                            </v-col>
                            <v-col cols="2">
                                <TimeCounter v-if="dt_timer" />
                            </v-col>
                            <v-col cols="2">
                                <span class="font-weight-600 font-weight-bold font-italic blue--gray--text"> {{ lbl_NextStep }} </span>
                            </v-col>
                        </v-row>
                    </v-card>
                </v-col>
            </v-row>
            <v-row dense>
                <v-col cols="12">
                    <v-card v-scroll.self="onScroll" class="overflow-y-auto overflow-x-hidden" :max-height="scroll_height">
                        <v-row dense class="pa-2">
                            <v-col cols="6">
                                <BaseInput :label="$t('pl')" v-model="txt_PLNm" @dblClick="$refs.refPLCenter.dialogIsShow = true">
                                    <template v-slot:append>
                                        <v-tooltip bottom>
                                            <template v-slot:activator="{ on }">
                                                <v-icon v-on="on" :color="currentTheme" @click="$refs.refPLCenter.dialogIsShow = true">mdi-window-restore</v-icon>
                                            </template>
                                        </v-tooltip>
                                        <v-tooltip bottom>
                                            <template v-slot:activator="{ on }">
                                                <v-icon v-on="on" :color="currentTheme" @click="txt_PLNm='',txt_PLCd='',txt_PLPk=''">mdi-eraser</v-icon>
                                            </template>
                                        </v-tooltip>
                                    </template>
                                </BaseInput>
                            </v-col>
                            <v-col cols="3">
                                <BaseInput :label="$t('slip_no')" v-model="txt_SlipNo" disabled />
                            </v-col>
                            <v-spacer />
                            <div class="d-flex">
                                <BaseButton icon_type="search" :btn_text="$t('search')" :disabled="isProcessing" @onclick="onClick('SEARCH')" />
                            </div>
                        </v-row>
                        <v-row dense class="pa-2">
                            <v-col cols="12" class="pa-1">
                                <DataGridView ref="grdDataRightPl" select_mode="Single" :max_height="limitHeight/3" @is_process="isProcessing=$event" :header="[
                                            {  dataField: 'PL_CD',            caption: this.$t('pl') , allowEditing: false },
                                            {  dataField: 'PL_NM',            caption: this.$t('pl_nm') , allowEditing: false }, 
                                            {  dataField: 'CODE_TYPE_ID',     caption: this.$t('cost_component_id') , allowEditing: false },
                                            {  dataField: 'CODE_TYPE_NM',     caption: this.$t('cost_component_nm') , allowEditing: false   },
                                            {  dataField: 'EXPENSE_AMT',      caption: this.$t('expense_amt') , allowEditing: false , dataType: 'number',formatFloat: 2, summaryType: 'sum',},
                                            {  dataField: 'CCY',              caption: this.$t('ccy') , allowEditing: false },
                                            {  dataField: 'PROGRESS_RATIO',   caption: this.$t('progress_ratio') , allowEditing: false, summaryType: 'sum', } 
                                        ]" @cellClick="oncellDblClick_grdDataRightPl" sel_procedure="AC_SEL_6085110_02_PL_NOCACHE" :filter_paras="[txt_TacWipfHeaderPk, txt_PLPk]" />
                            </v-col>
                        </v-row>
                        <v-row no-gutters class="pa-2">
                            <v-col cols="8">
                                <GwRadioGroup row activeTextColor="blue" :items="rd_GroupItem" v-model="sel_GroupItem" />
                            </v-col>
                            <v-col cols="1">
                                <BaseInput :label="$t('wip_item')" v-model="txt_WipItem" />
                            </v-col>
                            <v-col cols="1">
                                <BaseInput :label="$t('mat_item')" v-model="txt_MatItem" />
                            </v-col>
                            <v-col cols="1">
                                <BaseSelect :label="$t('type')" v-model="sel_Type" :lstData="cbo_Type" item-text="NAME" item-value="PK" :text_all="$t('all')" />
                            </v-col>
                            <v-spacer />
                            <div class="d-flex">
                                <BaseButton icon_type="search" :btn_text="$t('search')" :disabled="isProcessing" @onclick="onClick('SEARCH_RIGHT_ITEM')" />
                            </div>
                        </v-row>
                        <v-row dense class="pa-2">
                            <v-col cols="12" class="pa-1">
                                <DataGridView ref="grdDataRightItem" :max_height="limitHeight/3+70" @is_process="isProcessing=$event" :header="gridHeaderItem" select_mode="Single" sel_procedure="AC_SEL_6085110_03_ITEM_NOCACHE" :filter_paras="[txt_TacWipfHeaderPk, txt_Tac_ABPL_PK, txt_WipItem, txt_MatItem, sel_Type, sel_GroupItem]" @cellClick="oncellClick_grdDataRightItem" @setDataSource="onafterload_grdDataRightItem" />
                            </v-col>
                        </v-row>
                        <v-tabs-items v-model="sel_GroupItem">
                            <v-tab-item eager value="WIP_PROD" transition="fade-transition">
                                <v-row no-gutters class="pl-2">
                                    <v-col cols="4">
                                        <span class="font-weight-600 font-weight-bold font-italic red--text">{{$t("material_detail")}}</span>
                                    </v-col>
                                </v-row>
                                <v-row dense class="pa-2">
                                    <v-col cols="12" class="pa-1">
                                        <DataGridView ref="grdDataRightMat" :max_height="limitHeight/3" @is_process="isProcessing=$event" :header="[
                                            {  dataField: 'MAT_CD',         caption: this.$t('MAT_CD') , allowEditing: false },
                                            {  dataField: 'MAT_NM',         caption: this.$t('MAT_NM') , allowEditing: false }, 
                                            {  dataField: 'UOM',            caption: this.$t('UOM') , allowEditing: false },
                                            {  dataField: 'BEGIN_QTY',      caption: this.$t('BEGIN_QTY') , allowEditing: false , dataType: 'number', formatFloat: 2,summaryType: 'sum',  },
                                            {  dataField: 'MAT_IN_QTY',     caption: this.$t('MAT_IN_QTY') , allowEditing: false , dataType: 'number', formatFloat: 2,summaryType: 'sum',},
                                            {  dataField: 'MAT_TOTAL_IN',   caption: this.$t('MAT_TOTAL_IN') , allowEditing: false , dataType: 'number', formatFloat: 2,summaryType: 'sum',},
                                            {  dataField: 'CONS_OUT_QTY',   caption: this.$t('CONS_OUT_QTY') , allowEditing: false , dataType: 'number', formatFloat: 2,summaryType: 'sum', }, 
                                            {  dataField: 'WIP_END_QTY',    caption: this.$t('WIP_END_QTY') , allowEditing: false, dataType: 'number', formatFloat: 2,summaryType: 'sum', }, 
                                            {  dataField: 'MAT_UP',         caption: this.$t('MAT_UP') , allowEditing: false, dataType: 'number', formatFloat: 2,summaryType: 'sum', },  
                                            {  dataField: 'CONS_AMT',       caption: this.$t('CONS_AMT') , allowEditing: false, dataType: 'number', formatFloat: 2,summaryType: 'sum', },  
                                            {  dataField: 'END_AMT',        caption: this.$t('END_AMT') , allowEditing: false, dataType: 'number', formatFloat: 2,summaryType: 'sum', },  
                                            {  dataField: 'WH_NAME',        caption: this.$t('WH_NAME') , allowEditing: false }, 
                                            {  dataField: 'BY_PRODUCT_AMT', caption: this.$t('BY_PRODUCT_AMT') , allowEditing: false, dataType: 'number', formatFloat: 2,summaryType: 'sum', }, 
                                        ]" select_mode="Single" sel_procedure="AC_SEL_6085110_04_MATCOMP_D_NC" :filter_paras="[txt_TacWipfDetailPk,'MAT']" />
                                    </v-col>
                                </v-row>
                                <v-row no-gutters class="pl-2">
                                    <v-col cols="4">
                                        <span class="font-weight-600 font-weight-bold font-italic red--text">{{$t("component_detail")}}</span>
                                    </v-col>
                                </v-row>
                                <v-row dense class="pa-2">
                                    <v-col cols="12">
                                        <BaseTabs>
                                            <BaseTab :name="$t('component_type')">
                                                <v-row dense>
                                                    <v-col cols="12" class="pa-1">
                                                        <DataGridView ref="grdDataRightComType" :max_height="limitHeight/3" @is_process="isProcessing=$event" :header="[
                                                        {  dataField: 'PL',             caption: this.$t('PL') , allowEditing: false },
                                                        {  dataField: 'ITEM',           caption: this.$t('ITEM') , allowEditing: false }, 
                                                        {  dataField: 'COST_TYPE',      caption: this.$t('COST_TYPE') , allowEditing: false },
                                                        {  dataField: 'RATIO',          caption: this.$t('RATIO') , allowEditing: false , dataType: 'number', formatFloat: 2   },
                                                        {  dataField: 'COST_CONVERT_QTY',    caption: this.$t('COST_CONVERT_QTY') , allowEditing: false, dataType: 'number', formatFloat: 2   },
                                                        {  dataField: 'BG_QTY',         caption: this.$t('BG_QTY') , allowEditing: false, dataType: 'number', formatFloat: 2  },
                                                        {  dataField: 'IN_AMT',         caption: this.$t('IN_AMT') , allowEditing: false , dataType: 'number', formatFloat: 2  }, 
                                                        {  dataField: 'CO_AMT',         caption: this.$t('CO_AMT') , allowEditing: false, dataType: 'number', formatFloat: 2 }, 
                                                        {  dataField: 'WP_AMT',         caption: this.$t('WP_AMT') , allowEditing: false, dataType: 'number', formatFloat: 2  },   
                                                    ]" select_mode="Multiple" sel_procedure="AC_SEL_6085110_04_MATCOMP_D_NC" :filter_paras="[txt_TacWipfDetailPk,'COST']" />
                                                    </v-col>
                                                </v-row>
                                            </BaseTab>
                                            <BaseTab :name="$t('pl')">
                                                <v-row dense>
                                                    <v-col cols="12" class="pa-1">
                                                        <DataGridView ref="grdDataRightComPl" :max_height="limitHeight/3" @is_process="isProcessing=$event" :header="[
                                                        {  dataField: 'PL',             caption: this.$t('PL') , allowEditing: false },
                                                        {  dataField: 'ITEM',           caption: this.$t('ITEM') , allowEditing: false }, 
                                                        {  dataField: 'COST_TYPE',      caption: this.$t('COST_TYPE') , allowEditing: false },
                                                        {  dataField: 'RATIO',          caption: this.$t('RATIO') , allowEditing: false , dataType: 'number', formatFloat: 2   },
                                                        {  dataField: 'COST_CONVERT_QTY',    caption: this.$t('COST_CONVERT_QTY') , allowEditing: false, dataType: 'number', formatFloat: 2   },
                                                        {  dataField: 'BG_QTY',         caption: this.$t('BG_QTY') , allowEditing: false, dataType: 'number', formatFloat: 2  },
                                                        {  dataField: 'IN_AMT',         caption: this.$t('IN_AMT') , allowEditing: false , dataType: 'number', formatFloat: 2  }, 
                                                        {  dataField: 'CO_AMT',         caption: this.$t('CO_AMT') , allowEditing: false, dataType: 'number', formatFloat: 2 }, 
                                                        {  dataField: 'WP_AMT',         caption: this.$t('WP_AMT') , allowEditing: false, dataType: 'number', formatFloat: 2  },   
                                            ]" select_mode="Single" sel_procedure="AC_SEL_6085110_04_MATCOMP_D_NC" :filter_paras="[txt_TacWipfDetailPk,'PL']" />
                                                    </v-col>
                                                </v-row>
                                            </BaseTab>
                                            <BaseTab :name="$t('item')">
                                                <v-row dense>
                                                    <v-col cols="12" class="pa-1">
                                                        <DataGridView ref="grdDataRightComItem" :max_height="limitHeight/3" @is_process="isProcessing=$event" :header="[
                                                        {  dataField: 'PL',             caption: this.$t('PL') , allowEditing: false },
                                                        {  dataField: 'ITEM',           caption: this.$t('ITEM') , allowEditing: false }, 
                                                        {  dataField: 'COST_TYPE',      caption: this.$t('COST_TYPE') , allowEditing: false },
                                                        {  dataField: 'RATIO',          caption: this.$t('RATIO') , allowEditing: false , dataType: 'number', formatFloat: 2   },
                                                        {  dataField: 'COST_CONVERT_QTY',    caption: this.$t('COST_CONVERT_QTY') , allowEditing: false, dataType: 'number', formatFloat: 2   },
                                                        {  dataField: 'BG_QTY',         caption: this.$t('BG_QTY') , allowEditing: false, dataType: 'number', formatFloat: 2  },
                                                        {  dataField: 'IN_AMT',         caption: this.$t('IN_AMT') , allowEditing: false , dataType: 'number', formatFloat: 2  }, 
                                                        {  dataField: 'CO_AMT',         caption: this.$t('CO_AMT') , allowEditing: false, dataType: 'number', formatFloat: 2 }, 
                                                        {  dataField: 'WP_AMT',         caption: this.$t('WP_AMT') , allowEditing: false, dataType: 'number', formatFloat: 2  },   
                                            ]" select_mode="Single" sel_procedure="AC_SEL_6085110_04_MATCOMP_D_NC" :filter_paras="[txt_TacWipfDetailPk,'ITEM']" />
                                                    </v-col>
                                                </v-row>
                                            </BaseTab>
                                        </BaseTabs>
                                    </v-col>
                                </v-row>
                            </v-tab-item>
                        </v-tabs-items>
                    </v-card>
                </v-col>
            </v-row>

        </v-col>
    </v-row>
    <alert-dialog ref="alertDialog"></alert-dialog>
    <confirm-dialog ref="confirmDialog" @onConfirm="OnConfirmCancel" />
    <cost-center-dialog ref="refPLCenter" :companyPK="sel_Company" @returnData="handleReturnedPlUnit"></cost-center-dialog>
     <GwLoading :visible="dt_timer" />
</v-container>
</template>

<!-- ================================================================= END DESIGN LAYOUT & BEGIN SCRIPT ========================================================================= --> 

<script>
/*==================================================================== END IMPORT COMPONENT & BEGIN export default==================================================================*/
export default {
    /*############### DEFAULT #######################*/
    layout: "default",
    middleware: "user",
    /*############### components ####################*/
    components: {
        AlertDialog: () => import("@/components/dialog/AlertDialog"),
        ConfirmDialog: () => import("@/components/dialog/ConfirmDialog"),
        CostCenterDialog: () => import("@/components/dialog/CostCenterDialog"),
        TimeCounter: () => import("@/components/control/TimeCounter"),
        GwLoading: () => import("@/components/control/GwLoading.vue"),
    },
    /*############### data ##########################*/
    data: () =>
        ({
            btnProcess: false,
            btnUnProcess: false,
            btnMakeSlip: false,
            btnCancelSlip: false,
            dt_timer: false,
            lbl_NextStep: "",

            show_left: false,
            cols_left: "3",

            cbo_Company: [],
            sel_Company: 0,
            sel_CompanyPro: 0,
            cbo_BizPlace: [],
            sel_BizPlace: '',
            sel_BizPlacePro: '',
            dt_MonthFr: "",
            dt_MonthTo: "",
            dt_MonthPro: "",
            btnIconType: "skip_prev",
            txt_PLPk: "",
            txt_PLCd: "",
            txt_PLNm: "",
            txt_SlipNo: "",
            sel_GroupItem: "WIP_PROD",
            txt_WipItem: "",
            txt_MatItem: "",
            cbo_Type: [],
            sel_Type: '',
            scrollInvoked: 0,
            cbo_BizCenter: [],
            sel_BizCenterPro: "",
            _actionClick: "",
            txt_TacWipfHeaderPk: "",
            txt_Tac_ABPL_PK: "",
            gridHeaderItem: [],
            txt_TacWipfDetailPk: "",
            txt_ProOutHeaderPk: "",
            txt_ProInHeaderPk: ""
        }),
    /*############### created #######################*/
    created() {
        this.setDefault();
        this.getCompanyList();
    },
    /*############### watch ######################*/
    watch: {
        sel_Company(val) {
            if (val) {
                this.getCommonCode("BIZ_PLACE");
                this.getCommonCode("BIZ_CENTER");
                this.getCommonCode("COMP_TYPE");
            }
        },
        sel_GroupItem(val) {
            if (val) {
                this.onClick("SEARCH_RIGHT_ITEM");
            }
        }
    },
    /*############### computed ######################*/
    computed: {
        user() {
            return this.$store.getters["auth/user"]
        },
        limitHeight() {
            return this.windowHeight - 240
        },

        scroll_height() {
            return this.windowHeight - 200;
        },
        rd_GroupItem() {
            return [{
                    value: "WIP_PROD",
                    text: this.$t('wip_semi_prod')
                },
                {
                    value: "MAT_WIP",
                    text: this.$t('mat_wip')
                },
                {
                    value: "MAT",
                    text: this.$t('material')
                },
                {
                    value: "IN_MAT",
                    text: this.$t('input_mat')
                },
                {
                    value: "IN_GC",
                    text: this.$t('input_gc')
                },
                {
                    value: "IN_GC_COMP",
                    text: this.$t('input_gc_comp')
                }
            ]
        },
    },
    /*############### mounted #######################*/
    mounted() {
        this.sel_Company = this.user.TCO_COMPANY_PK;
    },
    /*############### methods #######################*/
    methods: {

        onScroll() {
            this.scrollInvoked++;
        },
        toggleLeft() {
            if (this.show_left == true) {
                this.show_left = false;
                this.cols_left = 0;
                this.btnIconType = "skip_next";
            } else {
                this.show_left = true;
                this.cols_left = 3;
                this.btnIconType = "skip_prev";
            }
        },
        setDefault() {
            this.dt_MonthFr = this._CurrentYMD('Y') + "01";
            this.dt_MonthTo = this._CurrentYMD('YYYYMM');
            this.dt_MonthPro = this._CurrentYMD('YYYYMM');
            this.show_left = true;
            this.cols_left = "3";
            this.onGeneralHeader();
        },
        async getCompanyList() {
            const dso = {
                type: "list",
                selpro: "sys_sel_list_company",
                para: [this.user.PK]
            };
            const result = await this._dsoCall(dso, "select", false);
            if (result) {
                this.cbo_Company = result;
            } else {
                this.cbo_Company = [];
            }
        },
        async getCommonCode(obj) {
            var Param = [],
                dso = {};
            switch (obj) {
                case "BIZ_PLACE":
                    dso = {
                        type: 'list',
                        selpro: 'SYS_SEL_BIZ_PLACE_V2',
                        para: [this.sel_Company, this.user.PK]
                    };
                    break;
                case "BIZ_CENTER":
                    dso = {
                        type: 'list',
                        selpro: 'AC_SEL_BIZ_BY_COMPANY',
                        para: [this.sel_Company]
                    };
                    break;
                case "COMP_TYPE":
                    dso = {
                        type: 'list',
                        selpro: 'AC_SEL_GET_COMPONENT_TYPE',
                        para: [this.user.PK]
                    };
                    break;
            }
            const result = (obj == 'BIZ_PLACE' || obj == 'BIZ_CENTER' || obj == 'COMP_TYPE') ? await this._dsoCall(dso, "select", false) : await this._getCommonCode(this.Param, this.sel_Company);
            if (result.length > 0) {
                switch (obj) {
                    case "BIZ_PLACE":
                        this.cbo_BizPlace = result;
                        break;
                    case "BIZ_CENTER":
                        this.cbo_BizCenter = result;
                        break;
                    case "COMP_TYPE":
                        this.cbo_Type = result;
                        break;
                }
            }
        },
        handleReturnedPlUnit(item) {
            this.txt_PLPk = item.PK;
            this.txt_PLCd = item.CODE + '-' + item.NAME;
            this.txt_PLNm = item.NAME;
        },
        onClick(obj, _arr = {}) {
            this._actionClick = obj;
            switch (obj) {
                case "SEARCH_LEFT":
                    this.$refs.grdDataLeft.loadData();
                    break;
                case "SEARCH_RIGHT_PL":
                    // console.log('vng-154-dvg^_^: > file: 6085110.vue > line 455 > onClick > _arr', _arr);
                    this.sel_BizCenterPro = _arr.TAC_ABCENTER_PK;
                    this.txt_SlipNo = _arr.SLIP_NO;
                    this.txt_TacWipfHeaderPk = _arr.TAC_WIPF_HEADER_PK
                    this.dt_MonthPro = _arr.STD_YYMM
                    this.sel_CompanyPro = _arr.TCO_COMPANY_PK
                    this.sel_BizPlacePro = _arr.TCO_BUSPLACE_PK
                    this.txt_PLPk = '';
                    this.$refs.grdDataRightPl.loadData();
                    this.$refs.grdDataRightItem.loadData();
                    break;
                case "SEARCH_RIGHT_ITEM":
                    this.onGeneralHeader();
                    if (Number(this.txt_TacWipfHeaderPk) > 0) {
                        this.$refs.grdDataRightItem.loadData();
                    }
                    break;
                case "WIP_PROD_DETAIL":
                    this.$refs.grdDataRightMat.loadData();
                    this.$refs.grdDataRightComType.loadData();
                    this.$refs.grdDataRightComPl.loadData();
                    this.$refs.grdDataRightComItem.loadData();
                    break;
                case 'PROCESS1':
                    this.$refs.confirmDialog.showConfirm('do_you_want_to_make_evaluation_for_this_wip?');
                    break;
                case 'UNPROCESS':
                    if (Number(this.txt_TacWipfHeaderPk) > 0) {
                        this.$refs.confirmDialog.showConfirm('are_you_sure_you_want_to_cancel_evaluation_of_month', '', false, ' ' + this.dt_MonthPro);
                    } else {
                        this.$refs.alertDialog.showAlert("warning", "warning", "please_choose_one_slip_no_want_to_cancel");
                    }
                    break;
                case 'MAKE_SLIP':
                    if (Number(this.txt_TacWipfHeaderPk) > 0) {
                        this.$refs.confirmDialog.showConfirm('are_you_sure_you_want_to_make_slip_of_month', '', false, ' ' + this.dt_MonthPro);
                    } else {
                        this.$refs.alertDialog.showAlert("warning", "warning", "please_choose_one_slip_no_want_to_make_slip");
                    }
                    break;
                case 'CANCEL_SLIP':
                    if (Number(this.txt_TacWipfHeaderPk) > 0) {
                        this.$refs.confirmDialog.showConfirm('are_you_sure_you_want_to_cancel_slip_with_slip_no', '', false, ' ' + this.txt_SlipNo);
                    } else {
                        this.$refs.alertDialog.showAlert("warning", "warning", "please_choose_one_slip_no_want_to_cancel_slip");
                    }
                    break;
            }
        },
        async OnConfirmCancel() {
            var dso = {} 
            this.btnProcess= false;
            this.btnUnProcess= false;
            this.btnMakeSlip= false;
            this.btnCancelSlip= false;
            switch (this._actionClick) {
                case 'PROCESS1':
                    this.dt_timer = true;
                    this.lbl_NextStep = this.$t("processing_step_1") + '...';
                    dso = {
                        type: "process",
                        updpro: "AC_SEL_6085110_05_PROCESS1_NC",
                        para: [this.sel_CompanyPro, this.sel_BizPlacePro, this.sel_BizCenterPro, this.dt_MonthPro]
                    };
                    break;
                case 'PROCESS2':
                    dso = {
                        type: "process",
                        updpro: "AC_SEL_6085110_05_PROCESS2_NC",
                        para: [this.sel_CompanyPro, this.sel_BizPlacePro, this.sel_BizCenterPro, this.dt_MonthPro, this.txt_ProInHeaderPk]
                    };
                    break;
                case 'UNPROCESS':
                    dso = {
                        type: "process",
                        updpro: "AC_SEL_6085110_05_UNPRO12_NC",
                        para: [this.sel_CompanyPro, this.txt_TacWipfHeaderPk]
                    };
                    this.dt_timer = true;
                    this.lbl_NextStep = this.$t("start_cancel") + '...';
                    break;
                case 'MAKE_SLIP':
                    this.dt_timer = true;
                    this.lbl_NextStep = this.$t("start_make_slip") + '...';
                    dso = {
                        type: "process",
                        updpro: "AC_SEL_6085110_06_MAKE_SLIP_NC",
                        para: [this.sel_CompanyPro, this.txt_TacWipfHeaderPk]
                    };
                    break;
                case 'CANCEL_SLIP':
                    this.dt_timer = true;
                    this.lbl_NextStep = this.$t("start_cancel_make_slip") + '...';
                    dso = {
                        type: "process",
                        updpro: "AC_SEL_6085110_06CANCELSLIP_NC",
                        para: [this.sel_CompanyPro, this.txt_TacWipfHeaderPk]
                    };
                    break;
            }
            // console.log('vng-154-dvg^_^: > file: 6085110.vue > line 534 > OnConfirmCancel > dso', dso);

            const result = await this._dsoCall(dso, "process", false);
            console.log('vng-154-dvg^_^: > file: 6085110.vue > line 555 > OnConfirmCancel > result', result);
            if (result != undefined && result && result.length > 0) {
                switch (this._actionClick) {
                    case 'PROCESS1':
                        this.txt_ProOutHeaderPk = result[0].PRO_OUT_HEADER_PK;
                        if (Number(this.txt_ProOutHeaderPk) > 0) {
                            this.txt_ProInHeaderPk = this.txt_ProOutHeaderPk;
                            this._actionClick = "PROCESS2";
                            this.lbl_NextStep = this.$t("processing_step_2") + '...';
                            this.OnConfirmCancel();
                        } else {
                            this.lbl_NextStep = this.$t("process_failed_step_1");
                            this.showNotification("warning", this.$t(result[0].MSG + '' + result[0].MSG_CD), "");
                            setTimeout(() => {
                                this.lbl_NextStep = '';
                                this.dt_timer = false;
                                this.onClearGrid()
                            }, 5000);
                        }
                        break;
                    case 'PROCESS2':
                        this.txt_ProOutHeaderPk = result[0].PRO_OUT_HEADER_PK;
                        if (Number(this.txt_ProOutHeaderPk) > 0) {
                            this.lbl_NextStep = this.$t("process_complete");
                            this.showNotification("success", this.$t("process_complete"), "");
                        } else {
                            this.lbl_NextStep = this.$t("process_failed_step_2");
                            this.showNotification("warning", this.$t("process_failed_step_2"), "");
                        }
                        setTimeout(() => {
                            this.lbl_NextStep = '';
                            this.dt_timer = false;
                            this.onClearGrid()
                        }, 5000);
                        break;
                    case 'UNPROCESS':
                        this.showNotification("success", this.$t(result[0].MSG), "");
                        setTimeout(() => {
                            this.lbl_NextStep = '';
                            this.dt_timer = false;
                            this.onClearGrid()
                        }, 5000);
                        break;
                    case 'MAKE_SLIP':
                        this.showNotification("success", this.$t(result[0].MSG), "");
                        setTimeout(() => {
                            this.lbl_NextStep = '';
                            this.dt_timer = false;
                            this.onClearGrid()
                        }, 5000);
                        break;
                    case 'CANCEL_SLIP':
                        this.showNotification("success", this.$t(result[0].MSG), "");
                        setTimeout(() => {
                            this.lbl_NextStep = '';
                            this.dt_timer = false;
                            this.onClearGrid()
                        }, 5000);
                        break;

                }
            } else {
                this.dt_timer = false;
                this.lbl_NextStep = '';
            }
            
                        
        },
        onClearGrid() {
            this.onClick('SEARCH_LEFT');
            this.txt_TacWipfHeaderPk = '';
            this.txt_SlipNo = '';
            this.txt_PLPk = '';
            this.$refs.grdDataRightPl.Clear();
            this.$refs.grdDataRightItem.Clear();
            this.$refs.grdDataRightMat.Clear();
            this.$refs.grdDataRightComType.Clear();
            this.$refs.grdDataRightComPl.Clear();
            this.$refs.grdDataRightComItem.Clear();
        },
        oncellClick_grdDataLeft(e) {
            // console.log('vng-154-dvg^_^: > file: 6085110.vue > line 513 > oncellClick_grdDataLeft > e', e);
            if (e.rowType === "data") {
                var _arr = {
                    TAC_ABCENTER_PK: e.data.TAC_ABCENTER_PK,
                    SLIP_NO: e.data.SLIP_NO,
                    TAC_WIPF_HEADER_PK: e.data.TAC_WIPF_HEADER_PK,
                    STD_YYMM: e.data.STD_YYMM + "01",
                    TCO_COMPANY_PK: e.data.TCO_COMPANY_PK,
                    TCO_BUSPLACE_PK: e.data.TCO_BUSPLACE_PK,

                };
                this.onClick("SEARCH_RIGHT_PL", _arr);
            }
        },
        oncellDblClick_grdDataRightPl(e) {
            if (e.rowType == "data") {
                var _arr = {
                    TAC_ABPL_PK: e.data.TAC_ABPL_PK
                };
                this.txt_Tac_ABPL_PK = _arr.TAC_ABPL_PK;
                this.onClick("SEARCH_RIGHT_ITEM", _arr);
            }
        },
        onafterload_grdDataRightItem() {
            if (this.sel_GroupItem == 'WIP_PROD') {
                this.$refs.grdDataRightMat.Clear();
                this.$refs.grdDataRightComType.Clear();
                this.$refs.grdDataRightComPl.Clear();
                this.$refs.grdDataRightComItem.Clear();
            }
        },
        oncellClick_grdDataRightItem(e) {
            if (e.rowType == "data") {
                if (this.sel_GroupItem == 'WIP_PROD') {
                    this.txt_TacWipfDetailPk = e.data.TAC_WIPF_DETAIL_PK;
                    console.log('vng-154-dvg^_^: > file: 6085110.vue > line 603 > oncellClick_grdDataRightItem >  this.txt_TacWipfDetailPk', this.txt_TacWipfDetailPk);
                    this.onClick("WIP_PROD_DETAIL");
                }
            }
        },
        onGeneralHeader() {
            var obj_grid = [];
            if (this.sel_GroupItem == "WIP_PROD") {
                // PK, PL_CD_NM, ITEMCODE, ITEMNAME, 
                // BEGIN_BAL_WIP_QTY, INPUT_WIP_QTY, PRO_WIP_QTY, END_BAL_WIP_QTY, BEGIN_BAL_WIP_AMT, INPUT_WIP_AMT, PRO_UNIT_COST_WIP, PRO_CONS_WIP_AMT, END_BAL_WIP_AMT, 
                // BEGIN_MAT_AMT, IN_MAT_AMT, BEGIN_IN_MAT_AMT, UNIT_MAT_AMT, CONS_MAT_AMT, END_MAT_AMT, 
                // BEGIN_COST_AMT, IN_COST_AMT, PRO_UNIT_COST, CONS_COST_AMT, END_BAL_COST_AMT,
                // IN_CONVERT_QTY_COST, BEGIN_BALANCE_AMT_COST, IN_AMT_COST, UNIT_COST_COST, CONSUMPTION_AMT_COST, END_AMT_COST, 
                // DEFECT_QTY, TRYOUT_QTY, DEFECT_AMT, TRYOUT_AMT
                obj_grid = [{
                        dataField: 'PL_CD_NM',
                        caption: this.$t('pl_cd_nm'),
                        allowEditing: false
                    },
                    {
                        dataField: 'ITEMCODE',
                        caption: this.$t('itemcode'),
                        allowEditing: false
                    },
                    {
                        dataField: 'ITEMNAME',
                        caption: this.$t('itemname'),
                        allowEditing: false
                    },
                    {
                        caption: this.$t('wip'),
                        columns: [{
                                dataField: 'BEGIN_BAL_WIP_QTY',
                                caption: this.$t('begin_bal_wip_qty'),
                                allowEditing: false,
                                dataType: 'number',
                                formatFloat: 2,summaryType: 'sum',
                            },
                            {
                                dataField: 'INPUT_WIP_QTY',
                                caption: this.$t('input_wip_qty'),
                                allowEditing: false,
                                dataType: 'number',
                                formatFloat: 2,summaryType: 'sum',
                            },
                            {
                                dataField: 'PRO_WIP_QTY',
                                caption: this.$t('pro_wip_qty'),
                                allowEditing: false,
                                dataType: 'number',
                                formatFloat: 2,summaryType: 'sum',
                            },
                            {
                                dataField: 'END_BAL_WIP_QTY',
                                caption: this.$t('end_bal_wip_qty'),
                                allowEditing: false,
                                dataType: 'number',
                                formatFloat: 2,summaryType: 'sum',
                            },
                            {
                                dataField: 'BEGIN_BAL_WIP_AMT',
                                caption: this.$t('begin_bal_wip_amt'),
                                allowEditing: false,
                                dataType: 'number',
                                formatFloat: 2,summaryType: 'sum',
                            },
                            {
                                dataField: 'INPUT_WIP_AMT',
                                caption: this.$t('input_wip_amt'),
                                allowEditing: false,
                                dataType: 'number',
                                formatFloat: 2,summaryType: 'sum',
                            },
                            {
                                dataField: 'PRO_UNIT_COST_WIP',
                                caption: this.$t('pro_unit_cost_wip'),
                                allowEditing: false,
                                dataType: 'number',
                                formatFloat: 2,summaryType: 'sum',
                            },
                            {
                                dataField: 'PRO_CONS_WIP_AMT',
                                caption: this.$t('pro_cons_wip_amt'),
                                allowEditing: false,
                                dataType: 'number',
                                formatFloat: 2,summaryType: 'sum',
                            },
                            {
                                dataField: 'END_BAL_WIP_AMT',
                                caption: this.$t('end_bal_wip_amt'),
                                allowEditing: false,
                                dataType: 'number',
                                formatFloat: 2,summaryType: 'sum',
                            },
                        ]
                    },
                    {
                        caption: this.$t('wip_material'),
                        columns: [{
                                dataField: 'BEGIN_MAT_AMT',
                                caption: this.$t('begin_mat_amt'),
                                allowEditing: false,
                                dataType: 'number',
                                formatFloat: 2,summaryType: 'sum',
                            },
                            {
                                dataField: 'IN_MAT_AMT',
                                caption: this.$t('in_mat_amt'),
                                allowEditing: false,
                                dataType: 'number',
                                formatFloat: 2,summaryType: 'sum',
                            },
                            {
                                dataField: 'BEGIN_IN_MAT_AMT',
                                caption: this.$t('begin_in_mat_amt'),
                                allowEditing: false,
                                dataType: 'number',
                                formatFloat: 2,summaryType: 'sum',
                            },
                            {
                                dataField: 'UNIT_MAT_AMT',
                                caption: this.$t('unit_mat_amt'),
                                allowEditing: false,
                                dataType: 'number',
                                formatFloat: 2,summaryType: 'sum',
                            },
                            {
                                dataField: 'CONS_MAT_AMT',
                                caption: this.$t('cons_mat_amt'),
                                allowEditing: false,
                                dataType: 'number',
                                formatFloat: 2,summaryType: 'sum',
                            },
                            {
                                dataField: 'END_MAT_AMT',
                                caption: this.$t('end_mat_amt'),
                                allowEditing: false,
                                dataType: 'number',
                                formatFloat: 2,summaryType: 'sum',
                            },
                        ]
                    },
                    {
                        caption: this.$t('wip_general_cost'),
                        columns: [{
                                dataField: 'BEGIN_COST_AMT',
                                caption: this.$t('begin_cost_amt'),
                                allowEditing: false,
                                dataType: 'number',
                                formatFloat: 2,summaryType: 'sum',
                            },
                            {
                                dataField: 'IN_COST_AMT',
                                caption: this.$t('in_cost_amt'),
                                allowEditing: false,
                                dataType: 'number',
                                formatFloat: 2,summaryType: 'sum',
                            },
                            {
                                dataField: 'PRO_UNIT_COST',
                                caption: this.$t('pro_unit_cost'),
                                allowEditing: false,
                                dataType: 'number',
                                formatFloat: 2,summaryType: 'sum',
                            },
                            {
                                dataField: 'CONS_COST_AMT',
                                caption: this.$t('cons_cost_amt'),
                                allowEditing: false,
                                dataType: 'number',
                                formatFloat: 2,summaryType: 'sum',
                            },
                            {
                                dataField: 'END_BAL_COST_AMT',
                                caption: this.$t('end_bal_cost_amt'),
                                allowEditing: false,
                                dataType: 'number',
                                formatFloat: 2,summaryType: 'sum',
                            },
                        ]
                    },
                    {
                        dataField: 'DEFECT_QTY',
                        caption: this.$t('DEFECT_QTY'),
                        allowEditing: false,
                        dataType: 'number',
                        formatFloat: 2,summaryType: 'sum',
                    },
                    {
                        dataField: 'TRYOUT_QTY',
                        caption: this.$t('TRYOUT_QTY'),
                        allowEditing: false,
                        dataType: 'number',
                        formatFloat: 2,summaryType: 'sum',
                    },
                    {
                        dataField: 'DEFECT_AMT',
                        caption: this.$t('DEFECT_AMT'),
                        allowEditing: false,
                        dataType: 'number',
                        formatFloat: 2,summaryType: 'sum',
                    },
                    {
                        dataField: 'TRYOUT_AMT',
                        caption: this.$t('TRYOUT_AMT'),
                        allowEditing: false,
                        dataType: 'number',
                        formatFloat: 2,summaryType: 'sum',
                    },
                ];

            }
            if (this.sel_GroupItem == "MAT_WIP") {
                // PL_CD_NM, WIP_CD, WIP_NM, PRO_QTY, END_QTY, MAT_CD, MAT_NM, UOM, CONS_QTY, CONS_AMT, END_AMT_QTY, END_AMT, FINAL_PRICE_YN, WH_ID
                obj_grid = [{
                        dataField: 'PL_CD_NM',
                        caption: this.$t('pl_cd_nm'),
                        allowEditing: false
                    },
                    {
                        dataField: 'WIP_CD',
                        caption: this.$t('wip_cd'),
                        allowEditing: false
                    },
                    {
                        dataField: 'WIP_NM',
                        caption: this.$t('wip_nm'),
                        allowEditing: false
                    },
                    {
                        dataField: 'PRO_QTY',
                        caption: this.$t('pro_qty'),
                        allowEditing: false,
                        dataType: 'number',
                        formatFloat: 2,summaryType: 'sum',
                    },
                    {
                        dataField: 'END_QTY',
                        caption: this.$t('end_qty'),
                        allowEditing: false,
                        dataType: 'number',
                        formatFloat: 2,summaryType: 'sum',
                    },
                    {
                        dataField: 'MAT_CD',
                        caption: this.$t('mat_cd'),
                        allowEditing: false
                    },
                    {
                        dataField: 'MAT_NM',
                        caption: this.$t('mat_nm'),
                        allowEditing: false
                    },
                    {
                        dataField: 'UOM',
                        caption: this.$t('uom'),
                        allowEditing: false
                    },
                    {
                        dataField: 'CONS_QTY',
                        caption: this.$t('cons_qty'),
                        allowEditing: false,
                        dataType: 'number',
                        formatFloat: 2,summaryType: 'sum',
                    },

                    {
                        dataField: 'CONS_AMT',
                        caption: this.$t('cons_amt'),
                        allowEditing: false,
                        dataType: 'number',
                        formatFloat: 2,summaryType: 'sum',
                    },
                    {
                        dataField: 'END_AMT_QTY',
                        caption: this.$t('end_qty'),
                        allowEditing: false,
                        dataType: 'number',
                        formatFloat: 2,summaryType: 'sum',
                    },
                    {
                        dataField: 'END_AMT',
                        caption: this.$t('end_amt'),
                        allowEditing: false,
                        dataType: 'number',
                        formatFloat: 2,summaryType: 'sum',
                    },
                    {
                        dataField: 'FINAL_PRICE_YN',
                        caption: this.$t('final_price_yn'),
                        allowEditing: false
                    },
                    {
                        dataField: 'WH_ID',
                        caption: this.$t('wh_id'),
                        allowEditing: false
                    },
                ];
            }
            if (this.sel_GroupItem == "MAT") {
                // AC_CD, AC_NM, ITEM_CODE, ITEM_NAME, UOM, PL, WH_NAME, 
                // BEGIN_QTY, IN_QTY, MELT_QTY, LOSS_QTY, CONS_QTY, END_QTY, 
                // BEGIN_AMT, IN_AMT, MELT_AMT, LOSS_AMT, CONS_AMT, END_AMT
                obj_grid = [{
                    dataField: 'AC_CD',
                    caption: this.$t('ac_cd'),
                    allowEditing: false
                }, {
                    dataField: 'AC_NM',
                    caption: this.$t('ac_nm'),
                    allowEditing: false
                }, {
                    dataField: 'ITEM_CODE',
                    caption: this.$t('item_code'),
                    allowEditing: false
                }, {
                    dataField: 'ITEM_NAME',
                    caption: this.$t('ITEM_NAME'),
                    allowEditing: false
                }, {
                    dataField: 'UOM',
                    caption: this.$t('uom'),
                    allowEditing: false
                }, {
                    dataField: 'PL',
                    caption: this.$t('pl'),
                    allowEditing: false
                }, {
                    dataField: 'WH_NAME',
                    caption: this.$t('wh_name'),
                    allowEditing: false
                }, {
                    dataField: 'BEGIN_QTY',
                    caption: this.$t('begin_qty'),
                    allowEditing: false,
                    dataType: 'number',
                    formatFloat: 2,summaryType: 'sum',
                }, {
                    dataField: 'IN_QTY',
                    caption: this.$t('in_qty'),
                    allowEditing: false,
                    dataType: 'number',
                    formatFloat: 2,summaryType: 'sum',
                }, {
                    dataField: 'MELT_QTY',
                    caption: this.$t('melt_qty'),
                    allowEditing: false,
                    dataType: 'number',
                    formatFloat: 2,summaryType: 'sum',
                }, {
                    dataField: 'LOSS_QTY',
                    caption: this.$t('loss_qty'),
                    allowEditing: false,
                    dataType: 'number',
                    formatFloat: 2,summaryType: 'sum',
                }, {
                    dataField: 'CONS_QTY',
                    caption: this.$t('cons_qty'),
                    allowEditing: false,
                    dataType: 'number',
                    formatFloat: 2,summaryType: 'sum',
                }, {
                    dataField: 'END_QTY',
                    caption: this.$t('end_qty'),
                    allowEditing: false,
                    dataType: 'number',
                    formatFloat: 2,summaryType: 'sum',
                }, {
                    dataField: 'BEGIN_AMT',
                    caption: this.$t('begin_amt'),
                    allowEditing: false,
                    dataType: 'number',
                    formatFloat: 2,summaryType: 'sum',
                }, {
                    dataField: 'IN_AMT',
                    caption: this.$t('in_amt'),
                    allowEditing: false,
                    dataType: 'number',
                    formatFloat: 2,summaryType: 'sum',
                }, {
                    dataField: 'MELT_AMT',
                    caption: this.$t('melt_amt'),
                    allowEditing: false,
                    dataType: 'number',
                    formatFloat: 2,summaryType: 'sum',
                }, {
                    dataField: 'LOSS_AMT',
                    caption: this.$t('loss_amt'),
                    allowEditing: false,
                    dataType: 'number',
                    formatFloat: 2,summaryType: 'sum',
                }, {
                    dataField: 'CONS_AMT',
                    caption: this.$t('cons_amt'),
                    allowEditing: false,
                    dataType: 'number',
                    formatFloat: 2,summaryType: 'sum',
                }, {
                    dataField: 'END_AMT',
                    caption: this.$t('end_amt'),
                    allowEditing: false,
                    dataType: 'number',
                    formatFloat: 2,summaryType: 'sum',
                }, ];
            }
            if (this.sel_GroupItem == "IN_MAT") {
                // PL_NM, PROD_ID, PROD_NM, PROD_QTY, MAT_ID, MAT_NM, UOM, 
                // NEED_QTY, ST_CONS_QTY, CONS_QTY, CONS_AMT, MELT_QTY, 
                // MELT_AMT, LOSS_QTY, LOSS_AMT, BEGIN_QTY, BEGIN_AMT, 
                // IN_QTY, IN_AMT, OUT_QTY, OUT_AMT, END_QTY, END_AMT, WH_ID
                obj_grid = [{
                        dataField: 'PL_NM',
                        caption: this.$t('PL_NM'),
                        allowEditing: false
                    },
                    {
                        dataField: 'PROD_ID',
                        caption: this.$t('PROD_ID'),
                        allowEditing: false
                    },
                    {
                        dataField: 'PROD_NM',
                        caption: this.$t('PROD_NM'),
                        allowEditing: false
                    },
                    {
                        dataField: 'PROD_QTY',
                        caption: this.$t('PROD_QTY'),
                        allowEditing: false,
                        dataType: 'number',
                        formatFloat: 2,summaryType: 'sum',
                    },
                    {
                        dataField: 'MAT_ID',
                        caption: this.$t('MAT_ID'),
                        allowEditing: false
                    },
                    {
                        dataField: 'MAT_NM',
                        caption: this.$t('MAT_NM'),
                        allowEditing: false
                    },
                    {
                        dataField: 'UOM',
                        caption: this.$t('UOM'),
                        allowEditing: false
                    },
                    {
                        dataField: 'NEED_QTY',
                        caption: this.$t('NEED_QTY'),
                        allowEditing: false,
                        dataType: 'number',
                        formatFloat: 2,summaryType: 'sum',
                    },
                    {
                        dataField: 'ST_CONS_QTY',
                        caption: this.$t('ST_CONS_QTY'),
                        allowEditing: false,
                        dataType: 'number',
                        formatFloat: 2,summaryType: 'sum',
                    },
                    {
                        dataField: 'CONS_QTY',
                        caption: this.$t('CONS_QTY'),
                        allowEditing: false,
                        dataType: 'number',
                        formatFloat: 2,summaryType: 'sum',
                    },
                    {
                        dataField: 'CONS_AMT',
                        caption: this.$t('CONS_AMT'),
                        allowEditing: false,
                        dataType: 'number',
                        formatFloat: 2,summaryType: 'sum',
                    },
                    {
                        dataField: 'MELT_QTY',
                        caption: this.$t('MELT_QTY'),
                        allowEditing: false,
                        dataType: 'number',
                        formatFloat: 2,summaryType: 'sum',
                    },
                    {
                        dataField: 'MELT_AMT',
                        caption: this.$t('MELT_AMT'),
                        allowEditing: false,
                        dataType: 'number',
                        formatFloat: 2,summaryType: 'sum',
                    },
                    {
                        dataField: 'LOSS_QTY',
                        caption: this.$t('LOSS_QTY'),
                        allowEditing: false,
                        dataType: 'number',
                        formatFloat: 2,summaryType: 'sum',
                    },
                    {
                        dataField: 'LOSS_AMT',
                        caption: this.$t('LOSS_AMT'),
                        allowEditing: false,
                        dataType: 'number',
                        formatFloat: 2,summaryType: 'sum',
                    },
                    {
                        dataField: 'BEGIN_QTY',
                        caption: this.$t('BEGIN_QTY'),
                        allowEditing: false,
                        dataType: 'number',
                        formatFloat: 2,summaryType: 'sum',
                    },
                    {
                        dataField: 'BEGIN_AMT',
                        caption: this.$t('BEGIN_AMT'),
                        allowEditing: false,
                        dataType: 'number',
                        formatFloat: 2,summaryType: 'sum',
                    },
                    {
                        dataField: 'IN_QTY',
                        caption: this.$t('IN_QTY'),
                        allowEditing: false,
                        dataType: 'number',
                        formatFloat: 2,summaryType: 'sum',
                    },
                    {
                        dataField: 'IN_AMT',
                        caption: this.$t('IN_AMT'),
                        allowEditing: false,
                        dataType: 'number',
                        formatFloat: 2,summaryType: 'sum',
                    },
                    {
                        dataField: 'OUT_QTY',
                        caption: this.$t('OUT_QTY'),
                        allowEditing: false,
                        dataType: 'number',
                        formatFloat: 2,summaryType: 'sum',
                    },
                    {
                        dataField: 'OUT_AMT',
                        caption: this.$t('OUT_AMT'),
                        allowEditing: false,
                        dataType: 'number',
                        formatFloat: 2,summaryType: 'sum',
                    },
                    {
                        dataField: 'END_QTY',
                        caption: this.$t('END_QTY'),
                        allowEditing: false,
                        dataType: 'number',
                        formatFloat: 2,summaryType: 'sum',
                    },
                    {
                        dataField: 'END_AMT',
                        caption: this.$t('END_AMT'),
                        allowEditing: false,
                        dataType: 'number',
                        formatFloat: 2,summaryType: 'sum',
                    },
                    {
                        dataField: 'WH_ID',
                        caption: this.$t('WH_ID'),
                        allowEditing: false
                    }
                ]
            }
            if (this.sel_GroupItem == "IN_GC") {
                // PL_NM, ITEM_CODE, ITEM_NAME, INPUT_QTY, DEF_DEFECT_QTY, DEF_TRYOUT_QTY, CODE_TYPE_NM, RATIO, IN_EXPENSE_AMT
                obj_grid = [{
                    dataField: 'PL_NM',
                    caption: this.$t('PL_NM'),
                    allowEditing: false
                }, {
                    dataField: 'ITEM_CODE',
                    caption: this.$t('ITEM_CODE'),
                    allowEditing: false
                }, {
                    dataField: 'ITEM_NAME',
                    caption: this.$t('ITEM_NAME'),
                    allowEditing: false
                }, {
                    dataField: 'INPUT_QTY',
                    caption: this.$t('INPUT_QTY'),
                    allowEditing: false,
                    dataType: 'number',
                    formatFloat: 2,summaryType: 'sum',
                }, {
                    dataField: 'DEF_DEFECT_QTY',
                    caption: this.$t('DEF_DEFECT_QTY'),
                    allowEditing: false,
                    dataType: 'number',
                    formatFloat: 2,summaryType: 'sum',
                }, {
                    dataField: 'DEF_TRYOUT_QTY',
                    caption: this.$t('DEF_TRYOUT_QTY'),
                    allowEditing: false,
                    dataType: 'number',
                    formatFloat: 2,summaryType: 'sum',
                }, {
                    dataField: 'CODE_TYPE_NM',
                    caption: this.$t('CODE_TYPE_NM'),
                    allowEditing: false
                }, {
                    dataField: 'RATIO',
                    caption: this.$t('RATIO'),
                    allowEditing: false,
                    dataType: 'number',
                    formatFloat: 2,summaryType: 'sum',
                }, {
                    dataField: 'IN_EXPENSE_AMT',
                    caption: this.$t('IN_EXPENSE_AMT'),
                    allowEditing: false,
                    dataType: 'number',
                    formatFloat: 2,summaryType: 'sum',
                }, ];
            }
            if (this.sel_GroupItem == "IN_GC_COMP") {
                // PL_NM, ITEM_CODE, ITEM_NAME, PRO_QTY, END_QTY, OUT_DEF_DEFECT_QTY, OUT_DEF_TRYOUT_QTY, 
                // CODE_TYPE_NM, COMPONENT_TYPE_NM, RATIO, BEGIN_EXPENSE_AMT, IN_EXPENSE_AMT, EXC_IN_EXPENSE_AMT,
                // OUT_EXPENSE_AMT, EXC_OUT_EXPENSE_AMT, END_EXPENSE_AMT, DEFECT_COST, TRYOUT_COST, DEFECT_IN_AMT, TRYOUT_IN_AMT
                obj_grid = [{
                        dataField: 'PL_NM',
                        caption: this.$t('pl_nm'),
                        allowEditing: false
                    },
                    {
                        dataField: 'ITEM_CODE',
                        caption: this.$t('item_code'),
                        allowEditing: false
                    },
                    {
                        dataField: 'ITEM_NAME',
                        caption: this.$t('item_name'),
                        allowEditing: false
                    },
                    {
                        dataField: 'PRO_QTY',
                        caption: this.$t('pro_qty'),
                        allowEditing: false,
                        dataType: 'number',
                        formatFloat: 2,summaryType: 'sum',
                    },
                    {
                        dataField: 'END_QTY',
                        caption: this.$t('end_qty'),
                        allowEditing: false,
                        dataType: 'number',
                        formatFloat: 2,summaryType: 'sum',
                    },
                    {
                        dataField: 'OUT_DEF_DEFECT_QTY',
                        caption: this.$t('out_def_defect_qty'),
                        allowEditing: false,
                        dataType: 'number',
                        formatFloat: 2,summaryType: 'sum',
                    },
                    {
                        dataField: 'OUT_DEF_TRYOUT_QTY',
                        caption: this.$t('out_def_tryout_qty'),
                        allowEditing: false,
                        dataType: 'number',
                        formatFloat: 2,summaryType: 'sum',
                    },
                    {
                        dataField: 'CODE_TYPE_NM',
                        caption: this.$t('code_type_nm'),
                        allowEditing: false
                    },
                    {
                        dataField: 'COMPONENT_TYPE_NM',
                        caption: this.$t('component_type_nm'),
                        allowEditing: false
                    },
                    {
                        dataField: 'RATIO',
                        caption: this.$t('ratio'),
                        allowEditing: false,
                        dataType: 'number',
                        formatFloat: 2,summaryType: 'sum',
                    },
                    {
                        dataField: 'BEGIN_EXPENSE_AMT',
                        caption: this.$t('begin_expense_amt'),
                        allowEditing: false,
                        dataType: 'number',
                        formatFloat: 2,summaryType: 'sum',
                    },
                    {
                        dataField: 'IN_EXPENSE_AMT',
                        caption: this.$t('in_expense_amt'),
                        allowEditing: false,
                        dataType: 'number',
                        formatFloat: 2,summaryType: 'sum',
                    },
                    {
                        dataField: 'EXC_IN_EXPENSE_AMT',
                        caption: this.$t('exc_in_expense_amt'),
                        allowEditing: false,
                        dataType: 'number',
                        formatFloat: 2,summaryType: 'sum',
                    },
                    {
                        dataField: 'OUT_EXPENSE_AMT',
                        caption: this.$t('out_expense_amt'),
                        allowEditing: false,
                        dataType: 'number',
                        formatFloat: 2,summaryType: 'sum',
                    },
                    {
                        dataField: 'EXC_OUT_EXPENSE_AMT',
                        caption: this.$t('exc_out_expense_amt'),
                        allowEditing: false,
                        dataType: 'number',
                        formatFloat: 2,summaryType: 'sum',
                    },
                    {
                        dataField: 'END_EXPENSE_AMT',
                        caption: this.$t('end_expense_amt'),
                        allowEditing: false,
                        dataType: 'number',
                        formatFloat: 2,summaryType: 'sum',
                    },
                    {
                        dataField: 'DEFECT_COST',
                        caption: this.$t('defect_cost'),
                        allowEditing: false,
                        dataType: 'number',
                        formatFloat: 2,summaryType: 'sum',
                    },
                    {
                        dataField: 'TRYOUT_COST',
                        caption: this.$t('tryout_cost'),
                        allowEditing: false,
                        dataType: 'number',
                        formatFloat: 2,summaryType: 'sum',
                    },
                    {
                        dataField: 'DEFECT_IN_AMT',
                        caption: this.$t('defect_in_amt'),
                        allowEditing: false,
                        dataType: 'number',
                        formatFloat: 2,summaryType: 'sum',
                    },
                    {
                        dataField: 'TRYOUT_IN_AMT',
                        caption: this.$t('tryout_in_amt'),
                        allowEditing: false,
                        dataType: 'number',
                        formatFloat: 2,summaryType: 'sum',
                    },

                ];
            }
            this.gridHeaderItem = obj_grid;
            // console.log('vng-154-dvg^_^: > file: 6085110.vue > line 783 > onGeneralHeader > obj_grid', obj_grid);
            // this.$refs.grdDataRightItem.reRender();
        },

    }
}
/*==================================================================== END export default  ========================================================================================*/
</script><!-- === vng-154 dvg ===-->
<!-- ================================================================= END SCRIPT  ============================================================================================== -->
