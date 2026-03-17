<!-- ================================================================= BEGIN DESIGN LAYOUT======================================================================================= -->
<template>
    <v-container fluid class="pa-0" v-resize="onResize">  
        <v-row no-gutters class=" pl-2 pt-2"> 
            <v-col cols="4">
                 <v-row  no-gutters  class="pb-2"> 
                    <v-col cols="12" >  
                        <v-card >  
                            <v-row  no-gutters class="pl-3 pr-3 pt-3 pb-3">   
                                <v-col cols="12"  >
                                    <BaseSelect :label="$t('company')" v-model="sel_Company" :lstData="cbo_Company" item-value="PK" item-text="TEXT" />
                                </v-col>
                            </v-row> 
                            <v-row  no-gutters class="pl-3 pr-3 pt-3 pb-3">   
                                <v-col cols="12">
                                    <BaseInput :label="$t('pl_code')" v-model="txtPl_CodeName" />
                                </v-col>
                            </v-row>
                            <v-row  no-gutters class="pl-3 pr-3 pt-3 pb-3">   
                                <v-col cols="12">
                                    <BaseInput :label="$t('allocate')" v-model="txtAllocate" />
                                </v-col>
                            </v-row>
                            <v-row  no-gutters class="pl-3 pt-3 pr-3 pb-3">  
                                <v-col cols="3"  class="pl-1 " >  
                                    <BaseDatePicker v-model="from_month" :label="$t('from_month')" month default></BaseDatePicker>
                                </v-col>  
                                <v-col cols="3"  class="pl-1 " >  
                                    <BaseDatePicker v-model="to_month" :label="$t('to_month')" month default></BaseDatePicker>
                                </v-col> 
                                <v-col cols="4" class="pr-3" >
                                     <v-checkbox dense hide-details class="mt-0" true-value="Y" false-value="N" :label="$t('active_yn')" v-model="activeYN"></v-checkbox>
                                </v-col> 
                                <v-col cols="2" class="pl-1" >
                                     <div class="d-flex justify-end">
                                        <BaseButton icon_type="search" :btn_text="$t('search')" @onclick="getLeftData()" :disabled="isProcessing" />
                                    </div>
                                </v-col>
                            </v-row>  
                        </v-card>
                    </v-col>
                 </v-row>
                 <v-row> 
                     <DataGridView
                        ref="grdMstLeft"
                        :max_height="limitHeight"
                        :header="[
                            {
                                dataField: 'SEQ',
                                caption: this.$t('seq'),
                                allowEditing: false
                            },
                            {
                                dataField: 'ALLOCATE_ID',
                                caption: this.$t('ALLOCATE_ID'),
                                allowEditing: false
                            },
                            {
                                dataField: 'ALLOCATE_NAME',
                                caption: this.$t('ALLOCATE_NAME'),
                                allowEditing: false,
                            },
                            {
                                dataField: 'ACTIVE_YN',
                                caption: this.$t('active_yn'),
                                cellTemplate: 'checkbox',
                                allowEditing: false,
                            }
                        ]" 
                        sel_procedure="AC_SEL_6080080_SEARCH"
                        select_mode="MultipleHideBox"
                        :auto_load="false"
                        :filter_paras="[
                            this.sel_Company,
                            this.txtPl_CodeName,
                            this.txtAllocate,
                            this.activeYN,
                            this.from_month,
                            this.to_month,
                        ]"
                        @cellClickData="onCellClickGridLeft"
                        @is_process="isProcessing = $event"
                    />
                 </v-row>
            </v-col>
            <v-col cols="8" class="pl-5">
                <v-card class="pa-0">
                    <v-row  no-gutters  class="pb-2">
                        <v-col cols="12">
                            <v-row dense>
                                <v-col cols="12" align="right">
                                    <div class="d-flex justify-end">
                                        <BaseButton icon_type="new" :btn_text="$t('new')" @onclick="onClickButtonMST('btnAddNewMaster')" :disabled="isProcessing" />
                                        <BaseButton icon_type="save" :btn_text="$t('save')" @onclick="onClickButtonMST('btnSaveMaster')" :disabled="isProcessing" />
                                        <BaseButton icon_type="delete" :btn_text="$t('delete')" @onclick="onClickButtonMST('btnDeleteMaster')" :disabled="isProcessing" />
                                    </div>
                                </v-col>
                            </v-row>  
                            <v-row no-gutters class="pl-5 pb-2">
                                <v-col cols="4" class="pl-3" >
                                    <BaseSelect :label="$t('company')" v-model="mstData.TCO_COMPANY_PK" :lstData="cbo_Company1" item-value="PK" item-text="TEXT" />
                                </v-col>
                                <v-col  cols="4" class="pl-3">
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
                                    <BaseInput :label="$t('allcate_id')" v-model="mstData.ALLOCATE_ID" />
                                </v-col>
                                <v-col cols="4" class="pl-3">
                                    <v-row align="center" justify="space-between" no-gutters>
                                        <v-col md="6">
                                            <BaseDatePicker :label="$t('period_from')" v-model="mstData.STD_YM" month ></BaseDatePicker>
                                        </v-col>
                                        <v-col md="6"  class="pl-5">
                                            <BaseDatePicker :label="$t('period_to')" v-model="mstData.EDT_YM" month ></BaseDatePicker>
                                        </v-col>
                                    </v-row>
                                </v-col>
                                <v-col cols="2" class="pl-2" >
                                     <v-checkbox dense hide-details class="mt-0" true-value="Y" false-value="N" :label="$t('active')" v-model="mstData.ACTIVE_YN"></v-checkbox>
                                </v-col> 
                            </v-row> 
                            <v-row no-gutters class="pl-5 pb-2">
                                <v-col cols="4" class="pl-3 pt-1">
                                    <BaseInput :label="$t('allcate_nm')" v-model="mstData.ALLOCATE_NAME" />
                                </v-col>
                                <v-col cols="4" class="pl-3">
                                    <v-row align="center" justify="space-between" no-gutters>
                                        <v-col md="10">
                                            <BaseSelect :label="$t('allcate_criteria')" v-model="lstCriteria" :lstData="typeCriteria" item-value="CODE" item-text="NAME" />
                                        </v-col>
                                        <v-col md="2" class="text-left">
                                            <v-tooltip bottom>
                                                <template v-slot:activator="{ on }">
                                                    <v-btn
                                                    icon
                                                    tile
                                                    :color="currentTheme"
                                                    :disabled="isProcessing"
                                                    @click="onFill('allo_crt')"
                                                    v-on="on"
                                                    >
                                                    <v-icon>mdi-content-duplicate</v-icon>
                                                    </v-btn>
                                                </template>
                                                <span>{{ $t("fill", "common") }}</span>
                                            </v-tooltip>
                                        </v-col>
                                    </v-row>
                                </v-col>
                                <v-col cols="4" class="pl-5 pr-5">
                                    <BaseInput :label="$t('crt_by')" v-model="mstData.CRT_BY" />
                                </v-col>
                            </v-row> 
                        </v-col>
                    </v-row>
                    <v-row dense class="pl-5">
                        <v-col cols="6" class="pl-5">
                            <v-btn-toggle
                            dense
                            mandatory
                            :color="currentTheme"
                            v-model="selectedTab"
                            >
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
                        <v-col cols="5" align="right" >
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
                        <v-col cols="5" align="right" >
                            <div class="d-flex justify-end">
                                <BaseButton icon_type="new" :btn_text="$t('new')" @onclick="onClickButtonGRP('btnAddNewGRP')" :disabled="isProcessing" />
                                <BaseButton icon_type="save" :btn_text="$t('save')" @onclick="onClickButtonGRP('btnSaveGRP')" :disabled="isProcessing" />
                                <BaseButton icon_type="delete" :btn_text="$t('delete')" @onclick="onClickButtonGRP('btnDeleteGRP')" :disabled="isProcessing" />
                            </div>
                        </v-col>
                    </v-row> 
                    <!-- show  grid tabAllocateACCD-->
                    <v-row  class="pl-5 pr-5"> 
                        <DataGridView
                            v-show="selectedTab == 'tabAllocateACCD'"
                            ref="grdAcc"
                            :max_height="limitHeight_ACC"
                            :header="AlloAccHeaders" 
                            sel_procedure="AC_SEL_6080080_ALLO_ACC"
                            :filter_paras="[
                                this.mstData.PK,
                                this.txtAccountCode,
                            ]"
                            upd_procedure="AC_UPD_6080080_ALLO_ACC"
                            :update_paras="[
                                'PK',
                                'TAC_ALLOCATE_SLIP_M_PK',
                                'SEQ',
                                'PL_CD',
                                'PL_NM',
                                'TAC_ABPL_PK',
                                'AC_CD',
                                'AC_NM',
                                'TAC_ABACCTCODE_PK',
                                'CRITARIE',
                                ]"
                            select_mode="MultipleHideBox"
                            :auto_load="false"
                            @is_process="isProcessing = $event"
                            @cellClick="onCellClickACC"
                            @cellDblClick="openDialogACC"
                        />
                        <!-- show  grid tabAllocateCostGrp-->
                        <DataGridView
                            v-show="selectedTab == 'tabAllocateCostGrp'"
                            ref="grdGroup"
                            :max_height="limitHeight_GRP"
                            :header="AlloCostGrpHeaders" 
                            sel_procedure="AC_SEL_6080080_ALLO_GRP"
                            :filter_paras="[
                                this.mstData.PK,
                                this.txtGroup,
                            ]"
                            upd_procedure="AC_UPD_6080080_ALLO_GRP"
                            :update_paras="[
                                'PK',
                                'TAC_ALLOCATE_SLIP_M_PK',
                                'SEQ',
                                'PL_CD',
                                'PL_NM',
                                'TAC_ABPL_PK',
                                'CODE_TYPE_ID',
                                'CODE_TYPE_NM',
                                'TAC_CODE_GROUP_PK',
                                'CRITARIE',
                                ]"
                            select_mode="MultipleHideBox"
                            :auto_load="false"
                            @is_process="isProcessing = $event"
                            @cellClick="onCellClickGRP"
                            @cellDblClick="openDialogGRP"
                        />
                    </v-row> 
                </v-card>
            </v-col>
        </v-row>    
        <alert-dialog ref="alertDialog" ></alert-dialog>  
        <confirm-dialog ref="refConfirmDialog"  @onConfirm="confirmMaster"></confirm-dialog>
        <cost-center-dialog ref="plCenterDialog" :companyPK="user.TCO_COMPANY_PK" @returnData="mappingPlCenter"></cost-center-dialog>
        <account-dialog ref="accountDialog" @returnAccountInfo="handleReturnedAccCode" :multiSelectMode="multiSelectMode"/>
        <code-group-dialog ref="refCodeGroup" :companyPK="l_tco_company_pk" :p_pk="l_TAC_ALLOCATE_SLIP_M_PK" @returnCodeGroupDialog="mappingCodeGroup" :multiSelectMode="multiSelectMode"></code-group-dialog>
    </v-container>   
</template>
<!-- ================================================================= END DESIGN LAYOUT & BEGIN SCRIPT ========================================================================= --> 

<script>  
/*==================================================================== BEGIN IMPORT COMPONENT ======================================================================================*/
    import ConfirmDialog                    from "@/components/dialog/ConfirmDialog";  
    import AlertDialog                      from "@/components/dialog/AlertDialog";  
    import DatePicker                       from '@/components/control/DatePicker';
    import DateControl                      from '@/components/control/DateControl';
    import NumberControl                    from '@/components/control/NumberControl.vue';
    import AccountDialog                    from "@/components/dialog/AccountDialog";
    import CostCenterDialog                 from '@/components/dialog/CostCenterDialog';
    import CodeGroupDialog                  from '@/components/dialog/CodeGroupDialog';
    import HRImport from '@/components/part/10/controls/hr_import.vue';
/*==================================================================== END IMPORT COMPONENT & BEGIN export default==================================================================*/  
    export default 
    {
        /*############### DEFAULT #######################*/
            layout: "default",
            middleware: "user",
        /*############### components ####################*/
            components: 
            {  
                ConfirmDialog, 
                AlertDialog, 
                DatePicker,
                DateControl,
                NumberControl,
                AccountDialog,
                CostCenterDialog,
                'code-group-dialog' : CodeGroupDialog,
                'hr-import' :HRImport ,
            },
        /*############### data ##########################*/
            data: () => 
            ({  
                //Grid left
                sel_Company : "",
                cbo_Company :[],
                txtPl_CodeName : "",
                txtAllocate : "",
                activeYN    : "Y",
                from_month : "",
                to_month  : "",

                //Grid right master
                cbo_Company1 : [],
                mstData: {},
                mstParas:[],
                lstCriteriaGrp : "",
                typeCriteria : [],
                lstCriteria : "",
                //tab
                selectedTab: undefined,
                txtAccountCode: "",
                txtGroup : "",
                //grid ACC
                grdACC_PK : null,
                selectedDatasACC: null,
                grdGRP_PK : null,
                selectedDatasGRP: null,
                l_tco_company_pk: 0,
                l_TAC_ALLOCATE_SLIP_M_PK :0,
                multiSelectMode: false,
                action : '',
                //import
                imp_validate: "",
                imp_add_param: [],


            }),
        /*############### created #######################*/
            async created() 
            {  
                this.getListCodes();
                this.initPara();
                this.initMasterData();
            },
        /*############### watch ######################*/
            watch:
            {
                txtAccountCode(val) {
                    if (!val) {
                        this.TAC_ABACCTCODE_PK = "";
                        this.txtAccountCode = '';
                    }
                },
                sel_Company(val){
                    this.l_tco_company_pk = val;
                },
            },
        /*############### computed ######################*/
            computed:
            {  
                user() { return this.$store.getters["auth/user"] },
                limitHeight() { return this.windowHeight - 330},  
                limitHeight_ACC() { return this.windowHeight- 350 }, 
                limitHeight_GRP() { return this.windowHeight - 350 },
                AlloAccHeaders() {
                    if (this.headers) return this.headers;
                    return [
                        { dataField: "PK",caption: this.$t("pk"), allowEditing: false, width: "0" },
                        { dataField: "SEQ",caption: this.$t("seq"),width: "50", allowEditing: false },
                        { dataField: "PL_CD",caption: this.$t("pl_code"),width: "80",allowEditing: false },
                        { dataField: "PL_NM", caption: this.$t("pl_name"), width: "120",allowEditing: false },
                        { dataField: "AC_CD", caption: this.$t("acc_cd"), width: "80", allowEditing: true },
                        { dataField: "AC_NM", caption: this.$t("acc_nm"), width: "130", allowEditing: true },
                        {
                            dataField: "CRITARIE",
                            caption: this.$t("allo_crt"),
                            width: "120",
                            lookup: { 
                                dataSource: this.typeCriteria, 
                                displayExpr:'NAME', 
                                valueExpr: 'CODE' 
                            },
                            allowEditing: true 
                        },
                    ];
                },
                AlloCostGrpHeaders() {
                    if (this.headers) return this.headers;
                    return [
                        { dataField: "PK",caption: this.$t("pk"), allowEditing: false, width: "0" },
                        { dataField: "SEQ",caption: this.$t("seq"),width: "50", allowEditing: false },
                        { dataField: "PL_CD",caption: this.$t("pl_code"),width: "90",  allowMerge: true, allowEditing: false },
                        { dataField: "PL_NM", caption: this.$t("pl_name"), width: "120",  allowMerge: true, allowEditing: false },
                        { dataField: "CODE_TYPE_ID", caption: this.$t("code_type_id"), width: "100", allowEditing: false },
                        { dataField: "CODE_TYPE_NM", caption: this.$t("code_type_name"), width: "120", allowEditing: false },
                        {
                            dataField: "CRITARIE",
                            caption: this.$t("allo_crt"),
                            width: "120",
                            lookup: { 
                                dataSource: this.typeCriteria, 
                                displayExpr:'NAME', 
                                valueExpr: 'CODE' 
                            },
                            allowEditing: true 
                        },
                    ];
                },
            },
        /*############### mounted #######################*/
            mounted() 
            {    
                this.sel_Company = this.user.TCO_COMPANY_PK; 
                //this.mstData.TCO_COMPANY_PK = this.user.TCO_COMPANY_PK; 
            }, 
        /*############### methods #######################*/
            methods: 
            {   
                async getListCodes() {
                    const dso = { type: "list", selpro: "SYS_SEL_LIST_COMPANY", para: [this.user.PK] };
                        const result = await this._dsoCall(dso, "select", false); 
                        if (result) 
                        {
                            this.cbo_Company = result; 
                            this.cbo_Company1 = result; 
                            this.sel_Company = this.cbo_Company[0].PK;
                        } 
                        else 
                        {
                            this.cbo_Company = []; 
                            this.cbo_Company1 = []; 
                            this.sel_Company = "";
                        }

                    const commoncode = await this._getCommonCode2(
                    ["A1400010"],
                    this.sel_Company
                    );
                    this.typeCriteria = commoncode[0];
                },
                async getLeftData()
                { 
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
                    this.$refs.plCenterDialog.dialogIsShow = true;
                },
                async mappingPlCenter(item) {
                    this.mstData.PL_CD = item.NAME;
                    this.mstData.CODE = item.CODE ;
                    this.mstData.NAME = item.NAME;
                    this.mstData.TAC_ABPL_PK = item.PK;

                    for (let i = 0; i < this.$refs.grdAcc.getDataSource().length; i++) {
                        var l_data = this.$refs.grdAcc.getDataSource()[i];
                        if(l_data.TAC_ALLOCATE_SLIP_M_PK == this.l_TAC_ALLOCATE_SLIP_M_PK){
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
                        if(l_data.TAC_ALLOCATE_SLIP_M_PK == this.l_TAC_ALLOCATE_SLIP_M_PK){
                            l_data.TAC_ABPL_PK = item.PK;
                            l_data.PL_CD = item.CODE;
                            l_data.PL_NM = item.NAME;
                            l_data._rowstatus = l_data.PK == '' ? 'i' : 'u';
                            let grdGroup = this.$refs.grdGroup.getControl();
                            await grdGroup.instance.saveEditData();
                         }
                    }

                },
                onClearPL() {
                   this.mstData.PL_CD = '';
                   this.mstData.TAC_ABPL_PK = '';
                },
                async onClickButtonMST(obj){
                        switch(obj){
                        case 'btnAddNewMaster':
                            this.initMasterData();
                            await this.$refs.grdAcc.Clear();
                            await this.$refs.grdGroup.Clear();
                        break;
                        case 'btnSaveMaster':
                            if (this.mstData._rowstatus != "i" && this.mstData._rowstatus != "d") {
                                    this.mstData._rowstatus = "u";
                                    this.$refs.grdAcc.saveData();
                                    this.$refs.grdGroup.saveData();
                                }
                                const dso = {
                                    type: "control",
                                    selpro: "AC_SEL_6080080_MST",
                                    updpro: "AC_UPD_6080080_MST",
                                    para: [this.mstData.PK],
                                    elname: this.mstParas,
                                    data: this.mstData,
                                };
                            let row = await this._dsoCall(dso, "update", true);
                            if (row) {
                                this.mstData = { ...row };
                                await this.$refs.grdMstLeft.loadData();
                            }
                        break;
                        case'btnDeleteMaster':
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
                        case'btnCopyMaster':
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
                    if(this.action == "delete") {
                            this.mstData._rowstatus = "d";
                        const dso = {
                                type: "control",
                                selpro: "AC_SEL_6080080_MST",
                                updpro: "AC_UPD_6080080_MST",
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
                    this.l_TAC_ALLOCATE_SLIP_M_PK = item.PK;
                },
                async searchMaster(p_tac_bg_inforh_pk) {
                    const dso = {
                        type: "control",
                        selpro: "AC_SEL_6080080_MST",
                        para: [p_tac_bg_inforh_pk],
                    };
                    let row = await this._dsoCall(dso, "select", false);
                        if (row) {
                            this.mstData = { ...row };
                            await this.$refs.grdAcc.loadData([p_tac_bg_inforh_pk, this.txtAccountCode]);
                            await this.$refs.grdGroup.loadData([p_tac_bg_inforh_pk, this.txtGroup]);
                            this.grdACC_PK = null; 
                            this.grdGRP_PK = null;
                        }
                },
                 //   show  grid  tabAllocateACCD
                async onClickButtonACC(obj){
                        switch(obj){
                        case 'btnAddNewACC':
                            if ( this.mstData.PK == 0 || this.mstData.PK == '' || this.mstData.PK == 'null') {
                                return this.showNotification(
                                "warning",
                                this.$t("PLS_CHOOSE_ONE_ROW_MASTER"),
                                "",
                                1000
                                );
                            }
                            this.action = '';
                            this.multiSelectMode = true;
                            this.$refs.accountDialog.dialogIsShow = true; 
                            
                        break;
                        case 'btnSaveACC': 
                            this.onClickButtonMST('btnSaveMaster');
                            //this.$refs.grdAcc.saveData();
                        break;
                        case'btnDeleteACC':
                            this.$refs.grdAcc.deleteRows();
                        break;
                    }
                },
                 handleReturnedAccCode(item) {
                    if(this.action == 'popupACC'){
                        this.$refs.grdAcc.setCellValue(
                            "AC_CD",
                            item.AC_CD,
                            this.itemClickRow.data.PK
                        );
                        this.$refs.grdAcc.setCellValue(
                            "AC_NM",
                            item.AC_NM,
                            this.itemClickRow.data.PK
                        );
                        this.$refs.grdAcc.setCellValue(
                            "TAC_ABACCTCODE_PK",
                            item.PK,
                            this.itemClickRow.data.PK
                        );
                        this.$refs.grdAcc.setValueColumnIfNull("TAC_ABACCTCODE_PK", item.PK);
                        this.$refs.grdAcc.setValueColumnIfNull("AC_CD", item.AC_CD);
                        this.$refs.grdAcc.setValueColumnIfNull("AC_NM", item.AC_NM);
                    }
                    else{
                        this.action = ''
                        for (var i = 0; i < item.length; i++) {
                            this.$refs.grdAcc.addRowStruct({
                                PK          : '',
                                SEQ         : this.$refs.grdAcc.getDataSource().length + 1,
                                TAC_ABACCTCODE_PK: item[i].PK,
                                AC_CD       :  item[i].AC_CD,
                                AC_NM       :  item[i].AC_NM,
                                TAC_ABPL_PK :  this.mstData.TAC_ABPL_PK,
                                PL_CD       :  this.mstData.CODE,
                                PL_NM       :  this.mstData.NAME,
                                TAC_ALLOCATE_SLIP_M_PK:  this.mstData.PK,
                            });
                        }
                    }  
                },
                openDialogACC(row){
                    this.itemClickRow = row;
                    if (row.column.dataField == "AC_CD" || row.column.dataField == "AC_NM") {
                        this.multiSelectMode = false;
                        this.action = 'popupACC'
                        this.$refs.accountDialog.dialogIsShow = true;
                        this.selectedRow = { ...row };
                    }
                },
                onCellClickACC(row){
                    this.grdACC_PK = row.data.PK;
                },
                 //   show  grid tabAllocateCostGrp 
                async onClickButtonGRP(obj){
                        switch(obj){
                        case 'btnAddNewGRP':
                            if ( this.mstData.PK == 0 || this.mstData.PK == '' || this.mstData.PK == 'null') {
                                return this.showNotification(
                                "warning",
                                this.$t("PLS_CHOOSE_ONE_ROW_MASTER"),
                                "",
                                1000
                                );
                            }
                            this.action = '';
                            this.multiSelectMode = true;
                            this.$refs.grdGroup.reRender();
                            this.$refs.refCodeGroup.dialogIsShow = true; 
                            
                        break;
                        case 'btnSaveGRP': 
                            this.onClickButtonMST('btnSaveMaster');
                            //this.$refs.grdGroup.saveData();
                        break;
                        case'btnDeleteGRP':
                            this.$refs.grdGroup.deleteRows();
                        break;
                    }
                },
                //grid new cost grp
                mappingCodeGroup(item) {
                     if(this.action == 'popupGrd'){
                        this.$refs.grdAcc.setCellValue(
                            "CODE_TYPE_ID",
                            item.CODE_TYPE_ID,
                            this.itemClickRow.data.PK
                        );
                        this.$refs.grdAcc.setCellValue(
                            "CODE_TYPE_NM",
                            item.CODE_TYPE_NM,
                            this.itemClickRow.data.PK
                        );
                        this.$refs.grdAcc.setCellValue(
                            "TAC_CODE_GROUP_PK",
                            item.PK,
                            this.itemClickRow.data.PK
                        );
                        this.$refs.grdAcc.setValueColumnIfNull("TAC_CODE_GROUP_PK", item.PK);
                        this.$refs.grdAcc.setValueColumnIfNull("CODE_TYPE_ID", item.CODE_TYPE_ID);
                        this.$refs.grdAcc.setValueColumnIfNull("CODE_TYPE_NM", item.CODE_TYPE_NM);
                    }
                    else{
                        this.action = '';
                        for (var i = 0; i < item.length; i++) {
                            this.$refs.grdGroup.addRowStruct({
                                PK                      :  '',
                                SEQ                     :  this.$refs.grdGroup.getDataSource().length + 1,
                                TAC_CODE_GROUP_PK       :  item[i].PK,
                                CODE_TYPE_ID            :  item[i].CODE_TYPE_ID,
                                CODE_TYPE_NM            :  item[i].CODE_TYPE_NM,
                                TAC_ABPL_PK             :  this.mstData.TAC_ABPL_PK,
                                PL_CD                   :  this.mstData.CODE,
                                PL_NM                   :  this.mstData.NAME,
                                TAC_ALLOCATE_SLIP_M_PK  :  this.mstData.PK,
                            });
                        }
                    }  
                },
                openDialogGRP(row){
                    this.itemClickRow = row;
                    if (row.column.dataField == "CODE_TYPE_ID" || row.column.dataField == "CODE_TYPE_NM") {
                        this.action = 'popupGrd';
                        this.$refs.refCodeGroup.dialogIsShow = true;
                        this.selectedRow = { ...row };
                    }
                },
                onCellClickGRP(row){
                    this.grdGRP_PK = row.data.PK;
                },
                /*-------openDialog ---------------*/
                onFill(obj)
                    {
                    // const userIdx = this.dataList.findIndex( x => x.PK === this.selectList.PK);
                        let userIdxAcc = this.$refs.grdAcc.getDataSource().findIndex((d) => d["PK"] ==  this.grdACC_PK);
                        let userIdxGrp = this.$refs.grdGroup.getDataSource().findIndex((d) => d["PK"] ==  this.grdGRP_PK);
                        switch(obj)
                        { 
                            case "allo_crt":
                                if (userIdxAcc > -1) {
                                    this.$refs.grdAcc.setCellSelected("CRITARIE",  this.lstCriteria)
                                }
                                else if (userIdxGrp > -1) {
                                    this.$refs.grdGroup.setCellSelected("CRITARIE",  this.lstCriteria)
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
                        "PL_CD",
                        "TAC_ABPL_PK",
                        "ALLOCATE_ID",
                        "ALLOCATE_NAME",
                        "STD_YM",
                        "EDT_YM",
                        "ACTIVE_YN",
                    ];
                },
                initMasterData() {
                    this.mstData = {
                        _rowstatus: "i",
                        PK: "",
                        TCO_COMPANY_PK : this.mstData.TCO_COMPANY_PK,
                        PL_CD: "",
                        TAC_ABPL_PK: "",
                        ALLOCATE_ID: "",
                        ALLOCATE_NAME: "",
                        STD_YM:"",
                        EDT_YM : "",
                        ACTIVE_YN : "Y",
                        CRT_BY: this.user.USER_ID,
                };
            },
        } 
    };
/*==================================================================== END export default  ========================================================================================*/ 
</script>
<!-- ================================================================= END SCRIPT  ============================================================================================== -->
 
