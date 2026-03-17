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
                                    <BaseSelect :label="$t('budget_type')" v-model="lstBudgetType" :lstData="typeInOutList" item-text="NAME" item-value="CODE" />
                                </v-col>
                            </v-row> 
                            <v-row  no-gutters class="pl-3 pr-3 pt-3 pb-3">   
                                <v-col cols="12">
                                    <BaseInput :label="$t('budget_name')" v-model="txt_budget_name" />
                                </v-col>
                            </v-row> 
                            <v-row  no-gutters class="pl-3 pt-3 pr-3 pb-3">  
                                <v-col cols="4"  class="pl-1 " >  
                                    <BaseDatePicker v-model="from_date" :label="$t('from_date')"></BaseDatePicker>
                                </v-col>  
                                <v-col cols="4"  class="pl-1 " >  
                                    <BaseDatePicker v-model="to_date" :label="$t('to_date')"></BaseDatePicker>
                                </v-col>  
                                <v-col cols="4" class="pl-1" >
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
                                dataField: 'INOUT_NAME',
                                caption: this.$t('in_out_type'),
                                allowEditing: false
                            },
                            {
                                dataField: 'BUDGET_CODE',
                                caption: this.$t('budget_code'),
                                allowEditing: false
                            },
                            {
                                dataField: 'BUDGET_NM',
                                caption: this.$t('budget_nm'),
                                allowEditing: false
                            },
                            {
                                dataField: 'START_DT',
                                caption: this.$t('start_date'),
                                dataType: 'date'
                            },
                           {
                                dataField: 'END_DT',
                                caption: this.$t('end_date'),
                                dataType: 'date'
                            }
                        ]" 
                        sel_procedure="AC_SEL_6021010_SEARCH"
                        select_mode="MultipleHideBox"
                        :auto_load="false"
                        :filter_paras="[
                            this.lstBudgetType,
                            this.txt_budget_name,
                            this.from_date,
                            this.to_date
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
                            <v-row  no-gutters class="pl-5 pb-5">  
                                <v-col cols="6">
                                    <BaseSelect :label="$t('in_out')" v-model="mstData.INOUT_TYPE" :lstData="typeInOutList" item-text="NAME" item-value="CODE" />
                                </v-col>
                                <v-col cols="5">
                                    <BaseCheckbox :label="$t('auto_plan_set')" true-value="Y" false-value="N" v-model="mstData.AUTO_PLAN_YN"/>
                                </v-col> 
                            </v-row> 
                            <v-row  no-gutters class="pl-5 pb-2">  
                                <v-col cols="11"  >
                                    <BaseInput outlined :label="$t('budget_code')" v-model="mstData.BUDGET_CODE" />
                                </v-col>
                            </v-row> 
                            <v-row  no-gutters class="pl-5 pt-2 pb-5 pr-10">  
                                <v-col cols="4">
                                    <BaseInput outlined :label="$t('budget_name')" v-model="mstData.BUDGET_NM" />
                                </v-col>
                                <v-col cols="4" class="pl-5">
                                    <BaseInput outlined :label="$t('budget_vie_name')" v-model="mstData.BUDGET_FNM" />
                                </v-col>
                                <v-col cols="4" class="pl-5 pr-2">
                                    <BaseInput outlined :label="$t('budget_kor_name')" v-model="mstData.BUDGET_LNM" />
                                </v-col>
                            </v-row> 
                             <v-row  no-gutters class="pl-5 pt-2 pb-5">  
                                 <v-col cols="5">
                                     <BaseInput readonly  :label="$t('acc_code_debit')" @dblClick="$refs.accountDialog.dialogIsShow = true, accCodeType = 'D'" v-model="mstData.ACC_CODE_DR" >
                                        <template v-slot:append>
                                            <v-tooltip bottom>
                                            <template v-slot:activator="{ on }">
                                                <v-icon v-on="on" :color="currentTheme" @click="$refs.accountDialog.dialogIsShow = true, accCodeType = 'D'">mdi-window-restore</v-icon>
                                            </template>
                                            <span>{{ $t('show_account') }}</span>
                                            </v-tooltip>
                                            <v-tooltip bottom>
                                            <template v-slot:activator="{ on }">
                                                <v-icon v-on="on" :color="currentTheme" @click="mstData.TAC_ABACCTCODE_PK_DR = '', mstData.ACC_CODE_DR = '', accCodeType = null">mdi-eraser</v-icon>
                                            </template>
                                            <span>{{ $t('reset') }}</span>
                                            </v-tooltip>
                                        </template> 
                                    </BaseInput>
                                </v-col>
                                <v-col cols="5" class="pl-5">
                                     <BaseInput readonly  :label="$t('acc_code_credit')" @dblClick="$refs.accountDialog.dialogIsShow = true, accCodeType = 'C'" v-model="mstData.ACC_CODE_CR" >
                                        <template v-slot:append>
                                            <v-tooltip bottom>
                                            <template v-slot:activator="{ on }">
                                                <v-icon v-on="on" :color="currentTheme" @click="$refs.accountDialog.dialogIsShow = true, accCodeType = 'C'">mdi-window-restore</v-icon>
                                            </template>
                                            <span>{{ $t('show_account') }}</span>
                                            </v-tooltip>
                                            <v-tooltip bottom>
                                            <template v-slot:activator="{ on }">
                                                <v-icon v-on="on" :color="currentTheme" @click="mstData.TAC_ABACCTCODE_PK_CR = '', mstData.ACC_CODE_CR = '', accCodeType = null">mdi-eraser</v-icon>
                                            </template>
                                            <span>{{ $t('reset') }}</span>
                                            </v-tooltip>
                                        </template>
                                    </BaseInput>
                                </v-col>
                            </v-row> 
                            <v-row  no-gutters class="pl-5 pt-2 pb-5">  
                                <v-col cols="5"  >
                                    <BaseDatePicker today v-model="mstData.START_DT" :label="$t('start_date')"></BaseDatePicker>
                                </v-col>
                                <v-col cols="5" class="pl-5">
                                    <BaseDatePicker v-model="mstData.END_DT" :label="$t('end_date')"></BaseDatePicker>
                                </v-col>
                            </v-row> 
                            <v-row  no-gutters class="pl-5 pt-2 pb-5">  
                                <v-col cols="10"  >
                                    <BaseInput outlined :label="$t('description')" v-model="mstData.DESCRIPTION_NM" />
                                </v-col>
                            </v-row> 
                            <v-row  no-gutters class="pl-5 pt-2 pb-5">  
                                <v-col cols="10"  >
                                    <BaseInput outlined :label="$t('l_description')" v-model="mstData.DESCRIPTION_LNM" />
                                </v-col>
                            </v-row> 
                            <v-row  no-gutters class="pl-5 pt-2 pb-5">  
                               <v-col cols="10"  >
                                    <BaseInput outlined :label="$t('f_description')" v-model="mstData.DESCRIPTION_FNM" />
                                </v-col>
                            </v-row> 
                        </v-col>
                    </v-row>
                    <v-row dense>
                        <v-col cols="12" align="right">
                            <div class="d-flex justify-end">
                                <BaseButton icon_type="new" :btn_text="$t('new')" @onclick="onClickButtonDTL('btnAddNewD')" :disabled="isProcessing" />
                                <BaseButton icon_type="save" :btn_text="$t('save')" @onclick="onClickButtonDTL('btnSaveD')" :disabled="isProcessing" />
                                <BaseButton icon_type="delete" :btn_text="$t('delete')" @onclick="onClickButtonDTL('btnDeleteD')" :disabled="isProcessing" />
                            </div>
                        </v-col>
                    </v-row> 
                    <v-row  class="pl-5"> 
                        <DataGridView
                            ref="grdDetail"
                            :max_height="limitHeight_DTL"
                            :header="[
                                {
                                    dataField: 'TRANS_TYPE',
                                    caption: this.$t('trans_type'),
                                    lookup: { 
                                        dataSource: this.typeTransList, 
                                        displayExpr:'NAME', 
                                        valueExpr: 'CODE' 
                                    }, 
                                },
                                {
                                    dataField: 'TR_TYPE',
                                    caption: this.$t('trans_code'),
                                    allowEditing: false
                                },
                                {
                                    dataField: 'TR_TPNM',
                                    caption: this.$t('trans_name'),
                                    allowEditing: false
                                },
                                {
                                    dataField: 'TR_TPKNM',
                                    caption: this.$t('trans_fname'),
                                    allowEditing: false
                                },
                                {
                                    dataField: 'TR_TPLNM',
                                    caption: this.$t('trans_lname'),
                                    allowEditing: false
                                },
                                {
                                    dataField: 'DESCRIPTION_NM',
                                    caption: this.$t('desc_name'),
                                    allowEditing: false
                                },
                                {
                                    dataField: 'DESCRIPTION_KNM',
                                    caption: this.$t('desc_fname'),
                                    allowEditing: false
                                },
                                {
                                    dataField: 'DESCRIPTION_LNM',
                                    caption: this.$t('desc_lname'),
                                    allowEditing: false
                                },
                                {
                                    dataField: 'AC_CD_DR',
                                    caption: this.$t('ac_cd_dr'),
                                    allowEditing: false
                                },
                                {
                                    dataField: 'AC_CD_CR',
                                    caption: this.$t('ac_cd_cr'),
                                    allowEditing: false
                                }
                            ]" 
                            sel_procedure="AC_SEL_6021010_DETAIL"
                            :filter_paras="[
                                this.mstData.PK
                            ]"
                            upd_procedure="AC_UPD_6021010_DETAIL"
                            :update_paras="[
                                'PK',
                                'TAC_BG_INFORH_PK',
                                'TAC_ABTRTYPE_PK',
                                'TRANS_TYPE',
                                'DESCRIPTION_NM',
                                'DESCRIPTION_KNM',
                                'DESCRIPTION_LNM',
                                'TAC_ABACCTCODE_PK_DR',
                                'TAC_ABACCTCODE_PK_CR',
                                ]"
                            select_mode="MultipleHideBox"
                            :auto_load="false"
                            @is_process="isProcessing = $event"
                            @cellDblClick="openDialog"
                        />
                    </v-row> 
                </v-card>
            </v-col>
        </v-row>    
        <alert-dialog ref="alertDialog" ></alert-dialog>  
        <account-dialog ref="accountDialog" @returnAccountInfo="handleReturnedAccount"></account-dialog>
        <confirm-dialog ref="refConfirmDialog"  @onConfirm="confirmMaster"></confirm-dialog>
        <transaction-type-dialog-6021010 ref="transTypeDialog2" @returnTransactionTypeInfo_6021010="mappingTransTypeAdd"></transaction-type-dialog-6021010>
        <transaction-type-dialog-6021010 ref="transTypeDialog" @returnTransactionTypeInfo_6021010="mappingTransType"></transaction-type-dialog-6021010>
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
    import TransactionTypeDialog            from "@/components/dialog/TransactionTypeDialog";
    import TransactionTypeDialog_6021010    from "@/components/dialog/TransactionTypeDialog_6021010";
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
                TransactionTypeDialog,
                'transaction-type-dialog-6021010' : TransactionTypeDialog_6021010
            },
        /*############### data ##########################*/
            data: () => 
            ({  
                from_date       : "",
                to_date         : "",
                //txt_budget_type     : "",
                lstBudgetType : "",
                txt_budget_name     : "",
                //right
                mstData: {},
                mstParas:[],
                typeInOutList: [],
                typeTransList : [],
                selectedRow: null,

                
                accCodeDebitPK: '',
                accCodeDebit: '',
                accCodeCreditPK: '',
                accCodeCredit: '',
                accCodeType: null,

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
            },
        /*############### computed ######################*/
            computed:
            {  
                 user() { return this.$store.getters["auth/user"] },
                 limitHeight() { return this.windowHeight-280 },  
                 
                 limitHeight_DTL() { return this.windowHeight-630 }, 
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
                    const dso_InOut_type_list = { 
                                        type: 'list', selpro: 'SYS_SEL_BUDGET_LIST_CODE', 
                                        para: ["IO",this.user.TCO_COMPANY_PK, "ACBD0010"] }
                    this.typeInOutList = await this._dsoCall(dso_InOut_type_list, 'select', false)
                    this.typeInOutList.push({CODE: "%", NAME:"Select All"});
                    this.lstBudgetType =  '%';
                    this.mstData.INOUT_TYPE =  'IN';//this.typeInOutList[0].CODE;

                    const dso_Trans_type_list = { 
                                        type: 'list', selpro: 'SYS_SEL_BUDGET_LIST_CODE', 
                                        para: ["TRANS",this.user.TCO_COMPANY_PK, "ACBD0020"] }
                    this.typeTransList = await this._dsoCall(dso_Trans_type_list, 'select', false)
                },
                async getLeftData()
                { 
                    this.$refs.grdMstLeft.loadData();
                },  
                handleReturnedAccount(data) {
                    if(this.accCodeType === "D") {
                        console.log(data);
                        this.mstData.TAC_ABACCTCODE_PK_DR = data.PK
                        this.mstData.ACC_CODE_DR = `${data.AC_CD} - ${data.AC_NM}`
                    } else {
                        this.mstData.TAC_ABACCTCODE_PK_CR = data.PK
                        this.mstData.ACC_CODE_CR = `${data.AC_CD} - ${data.AC_NM}`
                    }
                },
                onRowPrepared(e) {
                    if (e.rowType == "data") {
                        e.rowElement.style.backgroundColor = e.data.COLOR_CD;
                    } else if (e.rowType == "header") {
                        e.rowElement.classList.add("primary-gradient");
                    }
                },
                async onClickButtonMST(obj){
                        switch(obj){
                        case 'btnAddNewMaster':
                            this.initMasterData();
                            this.$refs.grdDetail.Clear();
                        break;
                        case 'btnSaveMaster':
                            if (this.mstData._rowstatus != "i" && this.mstData._rowstatus != "d") {
                                    this.mstData._rowstatus = "u";
                                    this.$refs.grdDetail.saveData();
                                }
                                const dso = {
                                    type: "control",
                                    selpro: "AC_SEL_6021010_BUDGET_MST",
                                    updpro: "AC_UPD_6021010_BUDGET_MST",
                                    para: [this.mstData.PK],
                                    elname: this.mstParas,
                                    data: this.mstData,
                                };
                            let row = await this._dsoCall(dso, "update", true);
                            if (row) {
                                this.mstData = { ...row };
                            }
                        break;
                        case'btnDeleteMaster':
                            //this.$refs.grdAttachFiles.deleteRows();
                            this.$refs.refConfirmDialog.showConfirm(this.$t("do_you_want_delete_this_slip"),"warning",true);
                        break;
                    }
                },
                async confirmMaster(){
                    this.mstData._rowstatus = "d";
                        const dso = {
                                type: "control",
                                selpro: "AC_SEL_6021010_BUDGET_MST",
                                updpro: "AC_UPD_6021010_BUDGET_MST",
                                para: [this.mstData.PK],
                                elname: this.mstParas,
                                data: this.mstData,
                        };
                        let row = await this._dsoCall(dso, "update", false);
                        this.initMasterData();
                        await this.$refs.grdMstLeft.loadData();
                },
                async onCellClickGridLeft(item) {
                    await this.searchMaster(item.PK);
                },
                async searchMaster(p_tac_bg_inforh_pk) {
                    const dso = {
                        type: "control",
                        selpro: "AC_SEL_6021010_BUDGET_MST",
                        para: [p_tac_bg_inforh_pk],
                    };
                    let row = await this._dsoCall(dso, "select", false);
                        if (row) {
                            this.mstData = { ...row };
                            await this.$refs.grdDetail.loadData([p_tac_bg_inforh_pk]);
                        }
                },
                async onClickButtonDTL(obj){
                        switch(obj){
                        case 'btnAddNewD':
                            if ( this.mstData.PK == 0 || this.mstData.PK == '' || this.mstData.PK == 'null') {
                                return this.showNotification(
                                "warning",
                                this.$t("PLS_CHOOSE_ONE_ROW_MASTER"),
                                "",
                                1000
                                );
                            }
                            this.$refs.grdDetail.reRender();
                            this.$refs.transTypeDialog2.dialogIsShow = true;
                            
                        break;
                        case 'btnSaveD': 
                            this.$refs.grdDetail.saveData();
                        break;
                        case'btnDeleteD':
                            this.$refs.grdDetail.deleteRows();
                        break;
                    }
                },
                mappingTransTypeAdd(item) 
                {
                        console.log(item.trans);
                        console.log(item.debit);
                        console.log(item.credit);
                        const e ={};
                        e.PK         			  =  "";
                        e.TAC_ABTRTYPE_PK         =  item.trans.PK;
                        e.TRANS_TYPE         	  =  "01";
                        e.TR_TYPE         	      =  item.trans.TR_TYPE;
                        e.TR_TPNM                 =  item.trans.TR_TPNM;
                        e.TR_TPKNM          	  =  item.trans.TR_TPKNM;
                        e.TR_TPLNM          	  =  item.trans.TR_TPLNM;
                        e.DESCRIPTION_NM          =  item.trans.DESCRIPT;
                        e.DESCRIPTION_LNM         =  item.trans.DESCRIPTKOR;
                        e.DESCRIPTION_KNM         =  item.trans.DESCRIPTLOCAL;
                        e.TAC_ABACCTCODE_PK_DR    =  item.debit.PK;
                        e.AC_CD_DR          	  =  item.debit.AC_CD;
                        e.TAC_ABACCTCODE_PK_CR    =  item.credit.PK;
                        e.AC_CD_CR                =  item.credit.AC_CD;
                        e.TAC_BG_INFORH_PK        =  this.mstData.PK;

                        this.$refs.grdDetail.addRowStruct(e)
                },
                /*-------openDialog ---------------*/
                openDialog(row)
                {
                    this.itemClickRow = row;
                    if (row.column.dataField != "TRANS_TYPE") {
                        this.$refs.transTypeDialog.dialogIsShow = true;
                        this.selectedRow = { ...row };
                    }
                },
                mappingTransType(item) 
                {
                    console.log(item.trans);
                    console.log(item.debit);
                    console.log(item.credit);
                        this.$refs.grdDetail.setCellValue(
                            "TAC_ABTRTYPE_PK",
                            item.trans.PK,
                            this.itemClickRow.data.PK
                        );
                        this.$refs.grdDetail.setCellValue(
                            "TR_TYPE",
                            item.trans.TR_TYPE,
                            this.itemClickRow.data.PK
                        );
                        this.$refs.grdDetail.setCellValue(
                            "TR_TPNM",
                            item.trans.TR_TPNM,
                            this.itemClickRow.data.PK
                        );
                         this.$refs.grdDetail.setCellValue(
                            "TR_TPKNM",
                            item.trans.PK,
                            this.itemClickRow.data.TR_TPKNM
                        );
                        this.$refs.grdDetail.setCellValue(
                            "TR_TPLNM",
                            item.trans.TR_TPLNM,
                            this.itemClickRow.data.PK
                        );
                        this.$refs.grdDetail.setCellValue(
                            "DESCRIPTION_NM",
                            item.trans.DESCRIPT,
                            this.itemClickRow.data.PK
                        );
                        this.$refs.grdDetail.setCellValue(
                            "DESCRIPTION_KNM",
                            item.trans.DESCRIPTKOR,
                            this.itemClickRow.data.PK
                        );
                        this.$refs.grdDetail.setCellValue(
                            "DESCRIPTION_LNM",
                            item.trans.DESCRIPTLOCAL,
                            this.itemClickRow.data.PK
                        );
                        this.$refs.grdDetail.setCellValue(
                            "AC_CD_DR",
                            item.debit.AC_CD,
                            this.itemClickRow.data.PK
                        );
                        this.$refs.grdDetail.setCellValue(
                            "TAC_ABACCTCODE_PK_DR",
                            item.debit.PK,
                            this.itemClickRow.data.PK
                        );
                         this.$refs.grdDetail.setCellValue(
                            "AC_CD_CR",
                            item.credit.AC_CD,
                            this.itemClickRow.data.PK
                        );
                        this.$refs.grdDetail.setCellValue(
                            "TAC_ABACCTCODE_PK_CR",
                            item.credit.PK,
                            this.itemClickRow.data.PK
                        );
                        this.$refs.grdDetail.setValueColumnIfNull("TAC_ABTRTYPE_PK", item.PK);
                        this.$refs.grdDetail.setValueColumnIfNull("TR_TYPE", item.TR_TYPE);
                        this.$refs.grdDetail.setValueColumnIfNull("TR_TPNM", item.TR_TPNM);
                        this.$refs.grdDetail.setValueColumnIfNull("TR_TPKNM", item.TR_TPKNM);
                        this.$refs.grdDetail.setValueColumnIfNull("TR_TPFNM", item.TR_TPFNM);
                        this.$refs.grdDetail.setValueColumnIfNull("DESCRIPTION_NM", item.DESCRIPT);
                        this.$refs.grdDetail.setValueColumnIfNull("DESCRIPTION_KNM", item.DESCRIPTKOR);
                        this.$refs.grdDetail.setValueColumnIfNull("DESCRIPTION_LNM", item.DESCRIPTLOCAL); 
                        this.$refs.grdDetail.setValueColumnIfNull("TAC_ABACCTCODE_PK_DR", item.debit.PK);
                        this.$refs.grdDetail.setValueColumnIfNull("TAC_ABACCTCODE_PK_CR", item.credit.PK);
                        this.$refs.grdDetail.setValueColumnIfNull("AC_CD_DR", item.credit.AC_CD);
                        this.$refs.grdDetail.setValueColumnIfNull("AC_CD_CR", item.credit.AC_CD); 
                },
                initPara() {
                    this.mstParas = [
                        "_rowstatus",				
                        "PK", 					
                        "INOUT_TYPE", 	
                        "BUDGET_CODE",		
                        "BUDGET_NM",
                        "BUDGET_LNM",
                        "BUDGET_KNM",
                        "TAC_ABACCTCODE_PK_DR",
                        "TAC_ABACCTCODE_PK_CR",
                        "START_DT",
                        "END_DT",
                        "AUTO_PLAN_YN",
                        "DESCRIPTION_NM",
                        "DESCRIPTION_KNM",
                        "DESCRIPTION_LNM",
                    ];
                },
                initMasterData() {
                    this.mstData = {
                        _rowstatus: "i",
                        PK: "",
                        INOUT_TYPE: this.mstData.INOUT_TYPE,
                        BUDGET_CODE: "",
                        BUDGET_NM: "",
                        BUDGET_LNM: "",
                        BUDGET_KNM: "",
                        ACC_CODE_DR: "",
                        ACC_CODE_CR:"",
                        TAC_ABACCTCODE_PK_DR : "",
                        TAC_ABACCTCODE_PK_CR : "",
                        START_DT: this._CurrentDate(),
                        END_DT: "",
                        AUTO_PLAN_YN: "Y",
                        DESCRIPTION_NM: "",
                        DESCRIPTION_KNM: "",
                        DESCRIPTION_LNM: "",
                    };
            },
        } 
    };
/*==================================================================== END export default  ========================================================================================*/ 
</script>
<!-- ================================================================= END SCRIPT  ============================================================================================== -->
 
