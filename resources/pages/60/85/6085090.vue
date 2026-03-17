<!-- ================================================================= BEGIN DESIGN LAYOUT======================================================================================= -->
<template>
    <v-container fluid class="pa-0" v-resize="onResize">  
        <v-row no-gutters class=" pl-2 pt-2"> 
            <v-col cols="5">
                 <v-row  no-gutters  class="pb-2"> 
                    <v-col cols="12" >  
                        <v-card >  
                            <v-row  no-gutters class="pl-3 pr-3 pt-3 pb-3">   
                                <v-col cols="12"  >
                                    <BaseSelect outlined :label="$t('company')" v-model="sel_Company" :lstData="cbo_Company" item-value="PK" item-text="TEXT" />
                                </v-col>
                            </v-row> 
                            <v-row  no-gutters class="pl-3 pr-3 pt-3 pb-3">   
                                <v-col cols="6" >
                                    <BaseInput outlined :label="$t('allcation')" v-model="txtAllcation" />
                                </v-col>
                                <v-col cols="6" class="pl-3">
                                    <BaseSelect outlined :label="$t('type_group')" v-model="lstTypeGroup" :lstData="typeGroup" item-text="NAME" item-value="CODE" />
                                </v-col>
                            </v-row>
                            <v-row  no-gutters class="pl-3 pt-3 pr-3 pb-3">  
                                <v-col cols="6"  class="pl-1" >  
                                    <BaseInput outlined :label="$t('slip_no')" v-model="txtSlipNo" />
                                </v-col>   
                                <v-col cols="6" class="pl-3" >
                                    <BaseSelect outlined :label="$t('status')" v-model="lstStatus" :lstData="typeStatus" item-value="PK" item-text="TEXT" />
                                </v-col>
                            </v-row> 
                            <v-row  no-gutters class="pl-3 pt-3 pr-3 pb-3">  
                                <v-col cols="4"  class="pl-1 " >  
                                    <BaseDatePicker outlined v-model="dt_month" :label="$t('month')" month default></BaseDatePicker>
                                </v-col>   
                                <v-col cols="8" class="pl-1" >
                                     <div class="d-flex justify-end">
                                        <BaseButton icon_type="search" :btn_text="$t('search')" @onclick="getLeftData()" :disabled="isProcessing" />
                                        <BaseButton icon_type="process" :btn_text="$t('confirm_allo_ratio_by_crt')" @onclick="onClickButtonMST('POPUP_ALLOCATION')" :disabled="isProcessing" />
                                    </div>
                                </v-col>
                            </v-row>  
                            <v-row  no-gutters class="pl-3 pt-3 pr-3 pb-3">  
                                <v-col cols="2"  class="pl-1 " >   </v-col>   
                                <v-col cols="10" class="pl-1" >
                                     <div class="d-flex justify-end">
                                        <BaseButton btn_type="icon" icon_type="process" :btn_text="$t('process')" @onclick="onClickButtonMST('btnProcessMaster')" :disabled="isDisabledPro" />
                                        <BaseButton btn_type="icon" icon_type="cancel" :btn_text="$t('cancel')" @onclick="onClickButtonMST('btnCancelMaster')" :disabled="isDisabledCancel" />
                                        <BaseButton icon_type="process" :btn_text="$t('make_slip')" @onclick="onClickButtonMST('btnMakeSlip')" :disabled="isDisabledMakeSlip" />
                                        <BaseButton icon_type="cancel" :btn_text="$t('cancel_slip')" @onclick="onClickButtonMST('btnCancelSlip')" :disabled="isDisabledCancelSlip" />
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
                                dataField: 'ALLEXP_ID',
                                caption: this.$t('allocate_id'),
                                allowEditing: false,
                                dataType: 'date'
                            },
                            {
                                dataField: 'ALLEXP_NM',
                                caption: this.$t('allocate_nm'),
                                allowEditing: false
                            },
                            {
                                dataField: 'TAC_HGTRH_PK',
                                caption: this.$t('slip_no'),
                                allowEditing: false,
                            },
                           {
                                dataField: 'STATUS',
                                caption: this.$t('month_process'),
                                allowEditing: false,
                            }
                        ]" 
                        sel_procedure="AC_SEL_6085090_SEARCH"
                        select_mode="Multiple"
                        :auto_load="false"
                        :filter_paras="[
                            this.sel_Company,
                            this.dt_month,
                            this.txtAllcation,
                            this.txtSlipNo,
                            this.lstStatus,
                            this.lstTypeGroup,
                        ]"
                        @cellClickData="onCellClickGridLeft"
                        @onSelectionChanged ="selectionGrid" 
                        @is_process="isProcessing = $event"
                    />
                 </v-row>
            </v-col>
            <v-col cols="7" class="pl-5">
                <v-card class="pa-0">
                    <v-row  no-gutters  class="pb-2">
                        <v-col cols="12">
                             <v-row no-gutters class="pl-5 pb-2">
                                 <v-col  cols="8" class="pl-3">
                                     <v-text-field outlined dense hide-details readonly :placeholder="$t('doubleclick_to_get_data')" :label="$t('pl')" @dblclick="openPlCenter" v-model="mstData.PL_CD">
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
                                <v-col cols="2" class="pl-1" >
                                     <div class="d-flex justify-end">
                                        <BaseButton icon_type="search" :btn_text="$t('search')" @onclick="onSearchDTL()" :disabled="isProcessing" />
                                    </div>
                                </v-col>
                            </v-row> 
                            <v-row no-gutters class="pl-5 pb-2">
                                <v-col cols="8"  class="pl-3">
                                   <v-text-field outlined ref="txtAccountCode" dense hide-details :placeholder="$t('doubleclick_to_get_data')" :label="$t('account')" @keypress.enter="onSearchDTL" @dblclick="openAccountDialog" v-model="mstData.ACC_CD">
                                        <template v-slot:append>
                                            <v-tooltip bottom>
                                                <template v-slot:activator="{ on }">
                                                <v-icon v-on="on" :color="currentTheme" @click="openAccountDialog">mdi-window-restore</v-icon>
                                                </template>
                                                <span>{{ $t('show_account') }}</span>
                                            </v-tooltip>
                                            <v-tooltip bottom>
                                                <template v-slot:activator="{ on }">
                                                <v-icon v-on="on" :color="currentTheme" @click="onClearACC">mdi-eraser</v-icon>
                                                </template>
                                                <span>{{ $t('reset') }}</span>
                                            </v-tooltip>
                                        </template>
                                    </v-text-field>
                                </v-col>
                            </v-row> 
                            <v-row no-gutters class="pl-5 pb-2">
                                <v-col cols="4" class="pl-3">
                                    <BaseInput outlined :label="$t('allocate_id')" v-model="mstData.ALLEXP_ID" />
                                </v-col>
                                <v-col cols="4" class="pl-3">
                                    <BaseInput outlined :label="$t('allocate_nm')" v-model="mstData.ALLEXP_NM" />
                                </v-col>
                            </v-row> 
                        </v-col>
                    </v-row>
                    <v-row  class="pl-5 pr-5"> 
                        <DataGridView
                            ref="grdDetail"
                            :max_height="limitHeight_DTL"
                            :header="[
                                {
                                    dataField: 'PL_CODE',
                                    caption: this.$t('pl_code'),
                                    allowEditing: false
                                }, 
                                {
                                    dataField: 'PL_NAME',
                                    caption: this.$t('pl_name'),
                                    allowEditing: false
                                }, 
                                {
                                    dataField: 'AC_CD',
                                    caption: this.$t('account_cd'),
                                    allowEditing: false
                                },
                                {
                                    dataField: 'AC_NM',
                                    caption: this.$t('account_nm'),
                                    allowEditing: false
                                },
                                {
                                    dataField: 'CCY',
                                    caption: this.$t('ccy'),
                                    allowEditing: false
                                },
                                {
                                    dataField: 'AMOUNT',
                                    caption: this.$t('amount'),
                                    allowEditing: true,
                                    dataType: 'number',
                                    formatFloat: 2,
                                    summaryType: 'sum',
                                },
                                {
                                    dataField: 'CRITARIE',
                                    caption: this.$t('allo_crt'),
                                    lookup: { 
                                        dataSource: this.typeCriteria, 
                                        displayExpr:'NAME', 
                                        valueExpr: 'CODE' 
                                    },
                                     allowEditing: true 
                                },
                                {
                                    dataField: 'PL_CD',
                                    caption: this.$t('pl_code'),
                                    allowEditing: false
                                },
                                {
                                    dataField: 'PL_NM',
                                    caption: this.$t('pl_name'),
                                    allowEditing: false
                                },
                                {
                                    dataField: 'RATIO',
                                    caption: this.$t('ratio'),
                                    allowEditing: true
                                }
                                ,
                                {
                                    dataField: 'AMOUNT_PER',
                                    caption: this.$t('allocated_amount'),
                                    allowEditing: true,
                                    dataType: 'number',
                                    formatFloat: 2,
                                    summaryType: 'sum',
                                }
                            ]" 
                            sel_procedure="AC_SEL_6085090_DTL"
                            :filter_paras="[
                                this.dt_month,
                                this.mstData.PK,
                                this.mstData.ACC_CD
                            ]"
                            select_mode="MultipleHideBox"
                            :auto_load="false"
                            @is_process="isProcessing = $event"
                        />
                    </v-row> 
                </v-card>
            </v-col>
        </v-row>    
        <alert-dialog ref="alertDialog" ></alert-dialog>  
        <confirm-dialog ref="refConfirmDialog"  @onConfirm="confirmMaster"></confirm-dialog>
        <account-dialog ref="accountDialog" @returnAccountInfo="mappingAccount" />
        <cost-center-dialog ref="plCenterDialog" :companyPK="user.TCO_COMPANY_PK" @returnData="mappingPlCenter"></cost-center-dialog>
        <AllocationRatioDialog ref="refAlloctionRatioDialog" :companyPK="sel_Company" />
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
    import AllocationRatioDialog            from '@/components/dialog/AllocationRatioDialog'; 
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
                AllocationRatioDialog,
            },
        /*############### data ##########################*/
            data: () => 
            ({  
                //Grid left
                sel_Company : "",
                cbo_Company :[],
                txtAllcation  : "",
                typeGroup :[],
                lstTypeGroup : "",
                txtSlipNo : "",
                //typeStatus :[],
                lstStatus : "",
                dt_month :"",
                isDisabledPro  :false,
                isDisabledCancel :false,
                isDisabledMakeSlip :true,
                isDisabledCancelSlip :true,
                mstData: {},

                //Grid detail
                txtAccountCode: "",
                typeCriteria : [],
                selectedRowsData : [],
                txt_Pk_Arr:"", 
                txtOrg_Pk :"",
                txt_SlipNo_Arr:"",


            }),
        /*############### created #######################*/
            async created() 
            {  
                this.getListCodes();
                this.initMasterData();
            },
        /*############### watch ######################*/
            watch:
            {
                txtAccountCode(val) {
                    if (!val) {
                        this.mstData.ACC_NM = "";
                        this.mstData.ACC_CD = "";
                    }else{
                        this.mstData.ACC_CD = val;
                    }
                },
            },
        /*############### computed ######################*/
            computed:
            {  
                user() { return this.$store.getters["auth/user"] },
                limitHeight() { return this.windowHeight-450 },  
                 
                limitHeight_DTL() { return this.windowHeight-280 }, 
                typeStatus() {
                    return [
                        { PK: "", TEXT: this.$t("") },
                        { PK: "2", TEXT: this.$t("confirm") },
                        { PK: "0", TEXT: this.$t("approved") },
                    ];
                }
            },
        /*############### mounted #######################*/
            mounted() 
            {    
                this.sel_Company = this.user.TCO_COMPANY_PK; 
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
                        } 
                        else 
                        {
                            this.cbo_Company = []; 
                        }

                    const commoncode = await this._getCommonCode2(
                    ["A1400002", "ACT00002"], 
                    this.sel_Company
                    );
                    this.typeCriteria = commoncode[0];
                    this.typeGroup = commoncode[1];
                },
                async getLeftData()
                { 
                    this.$refs.grdMstLeft.loadData();
                },  
                async onSearchDTL()
                { 
                    if (!this.mstData.PK) {
                            return this.showNotification(
                                "warning",
                                this.$t("please_save_data_firstly"),
                                "",
                                2000
                            );
                        }
                    this.$refs.grdDetail.loadData();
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
                mappingPlCenter(item) {
                    this.mstData.PL_CD = item.CODE + ' - ' + item.PL_NM;
                    this.mstData.PL_NM = item.PL_NM;
                   // this.mstData.TAC_ABPL_PK = item.PK;
                },
                onClearPL() {
                   this.mstData.PL_CD = '';
                  // this.mstData.TAC_ABPL_PK = '';
                },
                openAccountDialog() {
                    this.$refs.accountDialog.dialogIsShow = true; 
                },
                mappingAccount(item) {
                    this.mstData.ACC_NM = item.AC_CD + ' - ' + item.AC_NM;
                    this.mstData.ACC_CD = item.AC_CD;
                    //this.TAC_ABACCTCODE_PK = item.PK;
                },
                onClearACC() {
                    this.mstData.ACC_NM = "";
                    this.mstData.ACC_CD = "";
                   //this.mstData.TAC_ABACCTCODE_PK = "";
                },
                selectionGrid(e) {
                    this.selectedRowsData = e.selectedRowsData;
                    console.log(this.selectedRowsData);
                },
                async onClickButtonMST(obj){
                        switch(obj){
                        case 'POPUP_ALLOCATION':
                            this.$refs.refAlloctionRatioDialog.dialogIsShow = true;
                        break;
                        case 'btnProcessMaster':
                            this.txt_Pk_Arr = "";
                            for(let i=0; i< this.selectedRowsData.length; i++)
                            { 
                                this.txt_Pk_Arr += this.selectedRowsData[i].PK + ",";  
                            }
                            if(this.txt_Pk_Arr =="")
                            {			
                                return this.showNotification(
                                    "warning",
                                    this.$t("you_must_select_one_slip_to_process"),
                                    "",
                                    2000
                                );
                            }else{			
                                this.action = "process";
                                this.$refs.refConfirmDialog.showConfirm(this.$t("are_you_sure_you_wanna_process?"));
                            }
                        break;
                        case 'btnCancelMaster':
                            this.txt_Pk_Arr = "";
                            for(let i=0; i< this.selectedRowsData.length; i++)
                            { 
                                this.txt_Pk_Arr += this.selectedRowsData[i].PK + ",";  
                            }
                            if(this.txt_Pk_Arr =="")
                            {			
                                return this.showNotification(
                                    "warning",
                                    this.$t("you_must_select_one_slip_to_process"),
                                    "",
                                    2000
                                );
                            }else{			
                                this.action = "cancel";
                                this.$refs.refConfirmDialog.showConfirm(this.$t("are_you_sure_you_wanna_process?"));
                            }
                        break;
                        case'btnMakeSlip':
                            this.txtOrg_Pk  = "";
                            this.txt_Pk_Arr = "";
                            for(let i=0; i< this.selectedRowsData.length; i++)
                            { 
                                this.txt_Pk_Arr += this.selectedRowsData[i].PK + ",";  
                            }
                            if(this.txt_Pk_Arr =="")
                            {			
                                return this.showNotification(
                                    "warning",
                                    this.$t("you_must_select_one_slip_to_process"),
                                    "",
                                    2000
                                );
                            }else{			
                                this.action = "makeslip";
                                this.$refs.refConfirmDialog.showConfirm(this.$t("are_you_sure_you_wanna_make_slip?"));
                            }
                        break;
                        case'btnCancelSlip':
                           this.txt_SlipNo_Arr = "";
                            for(let i=0; i< this.selectedRowsData.length; i++)
                            { 
                                this.txt_SlipNo_Arr += this.selectedRowsData[i].TAC_HGTRH_PK + ",";  
                            }
                            if(this.txt_SlipNo_Arr =="")
                            {			
                                return this.showNotification(
                                    "warning",
                                    this.$t("you_must_select_one_slip_to_process"),
                                    "",
                                    2000
                                );
                            }else{			
                                this.action = "cancelslip";
                                this.$refs.refConfirmDialog.showConfirm(this.$t("are_you_sure_you_wanna_cancel_slip?"));
                            }
                    }
                },
                async confirmMaster() {
                    if(this.action == "process") {
                        const dso1 = {
                            type: "process",
                            updpro: "AC_PRO_6085090_PROCESS",
                            para: [this.dt_month, this.sel_Company, this.txt_Pk_Arr]
                        };
                        const result1 = await this._dsoCall(dso1, "process", false);
                        if (result1 != undefined && result1 && result1[0].STATUS) {
                        this.showNotification(
                                "success",
                                this.$t(result1[0].STATUS),
                                "",
                                5000
                            );
                        }
                    }else if (this.action == "cancel") {
                        const dso1 = {
                            type: "process",
                            updpro: "AC_PRO_6085090_CANCEL",
                            para: [this.dt_month, this.sel_Company, this.txt_Pk_Arr]
                        };
                        const result2 = await this._dsoCall(dso1, "process", false);
                        if (result2 != undefined && result2 && result2[0].STATUS) {
                        this.showNotification(
                                "success",
                                this.$t(result2[0].STATUS),
                                "",
                                5000
                            );
                        }
                    } else if (this.action == "makeslip") {
                        const dso3 = {
                            type: "process",
                            updpro: "AC_PRO_6085090_MAKE_SLIP",
                            para: [this.dt_month, this.sel_Company, this.txtOrg_Pk, this.txt_Pk_Arr]
                        };
                        const result3 = await this._dsoCall(dso3, "process", false);
                        if (result3 != undefined && result3 && result3[0].STATUS) {
                            this.showNotification(
                                "success",
                                this.$t(result3[0].STATUS),
                                "",
                                5000
                            );
                            this.getLeftData();
                        }
                    } else if (this.action == "cancelslip") {
                        const dso4 = {
                            type: "process",
                            updpro: "AC_PRO_6085090_CANCEL_SLIP",
                            para: [this.dt_month, this.sel_Company, this.txt_SlipNo_Arr]
                        };
                        const result4 = await this._dsoCall(dso4, "process", false);
                        if (result4 != undefined && result4 && result4[0].STATUS) {
                            this.showNotification(
                                "success",
                                this.$t(result4[0].STATUS),
                                "",
                                5000
                            );
                        }
                    }  
                    this.getLeftData(); 
                },
                async onCellClickGridLeft(item) {
                    await this.searchMaster(item.PK); 
                    this.isDisabledPro =true;
                    this.isDisabledCancel =true;
                    //alert(item.STATUS+''+Number(item.TAC_HGTRH_PK))
                    if(item.STATUS == null && Number(item.TAC_HGTRH_PK) == 0)
                    {//alert(1)
                        this.isDisabledPro =false;
                        this.isDisabledCancel =false;
                    }
                    if(item.STATUS != null && Number(item.TAC_HGTRH_PK) == 0)
                    {//alert(2)
                        this.isDisabledCancelSlip = true;
                        this.isDisabledMakeSlip= false;
                        this.isDisabledCancel =false;
                    }
                    if(item.STATUS != null && Number(item.TAC_HGTRH_PK) > 0)
                    {//alert(3)
                        this.isDisabledCancelSlip = false;
                        this.isDisabledMakeSlip= true;
                        this.isDisabledPro =true;
                        this.isDisabledCancel =true;
                    }
                },
                async searchMaster(p_tac_bg_inforh_pk) {
                    const dso = {
                        type: "control",
                        selpro: "AC_SEL_6085090_CTRL_MST",
                        para: [p_tac_bg_inforh_pk],
                    };
                    let row = await this._dsoCall(dso, "select", false);
                        if (row) {
                            this.mstData = { ...row };
                            await this.$refs.grdDetail.loadData([ this.dt_month, p_tac_bg_inforh_pk, this.mstData.ACC_CD]);
                        }
                },
                initMasterData() {
                    this.mstData = {
                        PK: "",
                        PL_CD: "",
                        PL_NM :"",
                        ACC_CD: "",
                        ACC_NM :"",
                        ALLEXP_ID: "",
                        ALLEXP_NM: "",
                        ACTIVE_YN : "",
                        CRT_BY: this.user.USER_ID,
                };
            },
                
        } 
    };
/*==================================================================== END export default  ========================================================================================*/ 
</script>
<!-- ================================================================= END SCRIPT  ============================================================================================== -->
 
