<template>
    <v-container fluid class="px-0 pt-0"  v-resize="onResize">
        <GwGridLayout dense colsPerRow="4" @callBackHeight="gridHeight = _calculateHeight($event,30)" containerClass="py-0" align="start">
            <GwGridLayout colspan="3" dense child colsPerRow="4" :containerHeight="infoHeight"
                align="start" :noPadding="true" class="overflow-y-hidden overflow-x-hidden"
            >
                <GwFlexBox colspan="12"  justify="end" >
                    <v-sheet class="mx-1 py-1" width="100%">
                        <GwFlexBox colspan="2"  justify="end" :noWrap="true">
                            <span colspan="12" style="font-weight: bold; color:rgb(var(--primary-color-start))" class="text-decoration-underline text-h5">{{$t('note_period')}} </span>
                            <v-spacer></v-spacer>
                            <BaseDatePicker :clearable="false" colspan="1" default year dense outlined :label="$t('year')" v-model="selectedYear" style="width: 120px!important"/>
                        </GwFlexBox>
                    </v-sheet>
                    <v-sheet class="mx-1" width="100%">
                        <BaseGridView :headertype="1" ref='idGrid'  colspan="12"
                            :height="gridHeight" :header="header" 
                            :editable="true" :id="'idGrid'"  
                            @cellDblClick="cellDblClick" :label-right="$t('double_click_to_show_detail')"
                        ></BaseGridView>
                    </v-sheet>
                </GwFlexBox>
                
            </GwGridLayout>
            

            <GwGridLayout colspan="9" dense child colsPerRow="4" :containerHeight="infoHeight"
                align="start" :noPadding="true" class="overflow-y-hidden overflow-x-hidden"
            >
                <GwFlexBox colspan="12"  justify="start">
                    <v-sheet class="px-1 py-1 pb-4" width="100%">
                        <GwFlexBox colspan="2"  class="py-1" justify="end" :noWrap="true">
                            <span  style="font-weight: bold; color:rgb(var(--primary-color-start))" class="text-decoration-underline text-h5">{{$t('monthly_note_register')}} </span>
                            <span  style="font-weight: bold; color:red" class="text-h6 px-4">{{$t('period')}}: </span>
                            <span  style="font-weight: bold; color:red" class="text-h6 px-4">{{selectedNotePeriod.NAME}} </span>
                            <v-spacer></v-spacer>
                            <span colspan="12" style="font-weight: bold; color:red" class="text-h5 px-4">{{selectedNotePeriod.STATUS_NM}} {{ selectedNotePeriod.EXCEPTION_NM ? `(${$t(selectedNotePeriod.EXCEPTION_NM)})` : ''}} </span>
                            <BaseButton btn_type="icon" icon_type="save" :btn_text="$t('save')" :disabled="isProcessing || isDisableSave" @onclick="onProcessConfirm('SAVE', onSave)"/>
                            <BaseButton btn_type="icon" icon_type="delete" :btn_text="$t('delete')" :disabled="isProcessing || isDisableDelete" @onclick="onProcessConfirm('DELETE', onDelete)"/>
                            <BaseButton btn_type="icon" icon_type="confirm" :btn_text="$t('confirm')" :disabled="isProcessing || isDisableConfirm" @onclick="confirmAction = 'CONFIRM'; onProcessConfirm('CONFIRM', onConfirm)"/>
                            <BaseButton btn_type="icon" icon_type="cancel" :btn_text="$t('cancel')" :disabled="isProcessing || isDisableCancel" @onclick="confirmAction = 'CANCEL'; onProcessConfirm('CANCEL', onConfirm)"/>
                        </GwFlexBox>
                    </v-sheet>

                    <v-sheet width="33%">
                        <GwFlexBox  justify="end"  :noWrap="true">
                            <v-sheet class="px-1 py-1" width="50%">
                                <BaseInput outlined :clearable="false" :label="$t('note_period')" v-model="selectedNotePeriod.PERIOD" disabled ></BaseInput>
                            </v-sheet>
                            <v-sheet class="px-1 py-1" width="50%">
                                <BaseInput outlined :clearable="false" :label="$t('register_period')" v-model="selectedNotePeriod.REGISTER_PERIOD" disabled ></BaseInput>
                            </v-sheet>
                        </GwFlexBox>

                        <v-textarea outlined :label="$t('notice_for_emp')"
                            rows="6" :height="textareaHeght-25" disabled
                            style="width:100%" no-resize
                            class="py-1 px-1"
                            dense v-model="selectedNotePeriod.NOTE_FOR_EMP"
                            counter="1000"  :counter-value="v => v? v.length : 0"
                        ></v-textarea>
                       
                    </v-sheet>
                    <v-divider vertical class="mx-2"></v-divider>
                    <v-sheet width="65%">
                        <GwFlexBox  justify="start"  :noWrap="true">
                            <v-sheet class="px-1 py-1" width="50%">
                                <BaseInput outlined :clearable="false" :label="$t('manager')" v-model="selectedNotePeriod.MANAGER_NM" mandatory readonly @click="getManager"></BaseInput>
                            </v-sheet>
                            <v-sheet class="px-1 py-1" width="25%">
                                <BaseInput outlined :clearable="false" :label="$t('manager_position')" v-model="selectedNotePeriod.MANAGER_POS" disabled ></BaseInput>
                            </v-sheet>
                            <v-sheet class="px-1 py-1" width="25%">
                                <BaseInput outlined :clearable="false" :label="$t('manager_feedback_time')" v-model="selectedNotePeriod.MANAGER_FEEDBACK_TIME" disabled ></BaseInput>
                            </v-sheet>
                        </GwFlexBox>

                        <GwFlexBox  justify="start"  :noWrap="true">
                            <v-sheet class="px-1 py-1" width="50%">
                                <v-textarea outlined :label="$t('remark_by_emp')"
                                    rows="6" :height="textareaHeght-25" 
                                    style="width:100%" no-resize
                                    class="py-1 "
                                    background-color="yellow lighten-3"
                                    dense v-model="selectedNotePeriod.REMARK_EMP"
                                    counter="1000"  :counter-value="v => v? v.length : 0"
                                ></v-textarea>
                            </v-sheet>
                            <v-sheet class="px-1 py-1" width="50%">
                                <v-textarea outlined :label="$t('remark_by_manager')"
                                    rows="6" :height="textareaHeght-25"  readonly
                                    style="width:100%" no-resize
                                    class="py-1 "
                                    dense v-model="selectedNotePeriod.REMARK_MNG"
                                    counter="1000"  :counter-value="v => v? v.length : 0"
                                ></v-textarea>
                            </v-sheet>
                            
                        </GwFlexBox>
                    </v-sheet>
                 
                </GwFlexBox>
            </GwGridLayout>


            <GwGridLayout colspan="12" dense child colsPerRow="4" :percentHeight="60" 
                align="start" :noPadding="true" class="overflow-y-hidden overflow-x-hidden"
            >
                <GwFlexBox colspan="12"  class="px-1 py-1" justify="end" :noWrap="true">
                    <span style="font-weight: bold; color:rgb(var(--primary-color-start))" class="text-decoration-underline text-h5">{{$t('factor_note')}} </span>
                    <v-spacer></v-spacer>
                    <BaseButton btn_type="icon" icon_type="add" :btn_text="$t('add')" :disabled="isProcessing" @onclick="onAddFactor"/>
                    <BaseButton btn_type="icon" icon_type="delete" :btn_text="$t('delete')" :disabled="isProcessing" @onclick="onDeleteFactor"/>
                    <BaseButton btn_type="icon" icon_type="undelete" :btn_text="$t('undelete')" :disabled="isProcessing" @onclick="onUnDeleteFactor"/>
                </GwFlexBox>

                <BaseGridView :headertype="1" ref='idGrid2'  colspan="12"
                    :height="gridHeight2" :header="header2" 
                    :editable="true" :id="'idGrid2'"  
                    @row-updated="cellChanged"
                ></BaseGridView>

            </GwGridLayout>

            
        </GwGridLayout>
        <employee-dialog ref="employeeDialog" @callBack="onAddManager" :selectionmode="'singlerow'" :period_pk="selectedNotePeriod.THR_NOTE_MONTHLY_PERIOD_PK"></employee-dialog>
    </v-container>  
</template>


<script>
import moment from 'moment';
import EmployeeDialog from '@/components/part/10/50/1050130_monthly_manager.vue';
export default {
    layout: 'default',
    middleware: 'user',
    components: { 
        'employee-dialog' :EmployeeDialog ,
    },


    data: () => ({
        header:[],
        header2:[],
        lstNotePeriod:[],
        lstNoteFactor:[],

        isDisableSave: false,
        isDisableDelete: false,
        isDisableConfirm: false,
        isDisableCancel: false,

        gridHeight: 0,
        selectedYear:null,
        selectedPeriod: null,
        selectedNotePeriod: {
            PK: null,
            NAME: 'name',
            STATUS: 'status',
            EXCEPTION_YN: 'N'
        },
        confirmAction: null,

        dsoGetPeriod: {
            type: 'grid',
            selpro: 'hr_sel_1050130_note_period',
        },

        dsoGetFactor: {
            type: 'grid',
            selpro: 'hr_sel_1050130_note_factor',
        },

        dsoGetPeriodInfo: {
            type: 'control',
            selpro: 'hr_sel_1050130_note_info',
            updpro: 'hr_upd_1050130_note_info',
            elname: [
                "_rowstatus", 'PK', 'THR_NOTE_MONTHLY_PERIOD_PK', 'THR_EMP_PK', 'MANAGER_PK', 'REMARK_EMP'
            ],
        },

        dsoGetPeriodInfoDetail: {
            type: 'grid',
            selpro: 'hr_sel_1050130_note_info_d',
            updpro: 'hr_upd_1050130_note_info_d',
            elname: [
                "_rowstatus", 'PK', 'THR_NOTE_MONTHLY_PERIOD_PK', 'THR_NOTE_MONTHLY_EMP_PK', 'THR_EMP_PK', 'THR_NOTE_FACTOR_PK', 'DESCRIPTION', 'SEQ'
            ],
            requirecol: [
                'THR_NOTE_MONTHLY_PERIOD_PK', 'THR_NOTE_MONTHLY_EMP_PK', "THR_EMP_PK", 'THR_NOTE_FACTOR_PK', 'DESCRIPTION'
            ]
        },

        dsoConfirm: {
            type: "process",
            updpro: 'hr_pro_1050130_confirm',
        },
    }),
    watch: {
      selectedYear:function(value) {
            if(value) {
                setTimeout(() => {
                    this.onGetNotePeriod();
                }, 100);
            }
        },
    },

    computed: {
        user: function () {
            return this.$store.getters["auth/user"];
        } ,
        textareaHeght : function(){ 
            return this.gridHeight - 35*2;
        }, 
        infoHeight: function(){ 
            return this.gridHeight + 50;
        },
        gridHeight2:function(){
             return this.gridHeight*2 -50;
        },
    },

    async created() {
        this.prepareCommonData();
    },

    methods: {
        async prepareCommonData(){

            this.header = [
               { title: ("seq" )     , field:"SEQ"        , editable: false  , type: "", width:'20%' , alignment:"center"},
               { title: ("title" )     , field:"NAME"        , editable: false  , type: "", width:'80%'},
            ];

            await this.createHeaderFactor();
        },

        async createHeaderFactor() {
            if(this.selectedNotePeriod.THR_NOTE_MONTHLY_PERIOD_PK) {
                await this.onGetFactorList();
            }

            this.header2 = [
               { title: ("seq" )     , field:"SEQ"        , editable: true  , type: "", width:'10%' , fixed:true, alignment:"center"},
               { title: ("factor"), field: "THR_NOTE_FACTOR_PK", editable: true, type: "list", datasource: { KEY: 'PK', VALUE: 'NAME', data: this.lstNoteFactor } , width:'20%', fixed:true},

               { title: ("mandatory_yn" )     , field:"MANDATORY_YN" , editable: false , width:'10%' , type: "boolean"},
               { title: ("description" )     , field:"DESCRIPTION" , editable: true  , type: "", width:'30%'},
               { title: ("manager_feedback" )     , field:"MANAGER_FEEDBACK" , editable: false  , type: "", width:'30%'},

               { title: ("." )     , field:"PK" , editable: false  , type: "", visible:false},
               { title: ("." )     , field:"THR_NOTE_MONTHLY_PERIOD_PK" , editable: false  , type: "", visible:false},
               { title: ("." )     , field:"THR_NOTE_MONTHLY_EMP_PK" , editable: false  , type: "", visible:false},
               { title: ("." )     , field:"THR_EMP_PK" , editable: false  , type: "", visible:false},
            ];
        },

        async onGetFactorList(){
            this.dsoGetFactor.para = [this.selectedNotePeriod.TCO_COMPANY_PK, this.selectedNotePeriod.FROM_DT, this.selectedNotePeriod.TO_DT];
            const result = await this._dsoCall(this.dsoGetFactor, 'select', false);
            if(result && result.length > 0) {
                this.lstNoteFactor = [...result];
            } 
        },

        async onGetNotePeriod(){
            this.dsoGetPeriod.para = [this.user.TCO_COMPANY_PK, this.selectedYear];
            this.$refs.idGrid.onSearch(this.dsoGetPeriod);
        },

        cellChanged(args, rowData) {
            let column = args.datafield;
            let rowIdx = args.rowindex;
            if(column == "THR_NOTE_FACTOR_PK" ) {
                let _factor = this.lstNoteFactor.find(q => q.PK == rowData.THR_NOTE_FACTOR_PK);
                try {
                    this.$refs.idGrid2.onSet("MANDATORY_YN", _factor.MANDATORY_YN, true, rowIdx);
                } catch{}
            }
        },

        async cellDblClick(data) {
            this.selectedPeriod = {... data};
            await this.onGetPeriodInfo(data)
        },

        async onGetPeriodInfo(data) {
            this.dsoGetPeriodInfo.para = [ data.data.PK, this.user.THR_ABEMP_PK ];
            
            const result = await this._dsoCall(this.dsoGetPeriodInfo, 'select', false);
            if(result) {
                this.selectedNotePeriod = {...result};
                if(this.selectedNotePeriod.PK == null) {
                    this.selectedNotePeriod._rowstatus = 'i';
                }

                await this.createHeaderFactor();
                await this.onGetPeriodDetail();
                this.onCheckButton();
            } 
        },

        async onGetPeriodDetail() {
            this.dsoGetPeriodInfoDetail.para = [ this.selectedNotePeriod.THR_NOTE_MONTHLY_PERIOD_PK, this.user.THR_ABEMP_PK ];
            await this.$refs.idGrid2.onSearch(this.dsoGetPeriodInfoDetail);
            if(this.selectedNotePeriod.STATUS == "00" && this.selectedNotePeriod.EXCEPTION_YN == "N" ) {
                this.onLoadMandatoryFactor();
            }
            
        },

        async onLoadMandatoryFactor(){
            
            let mandatories = this.lstNoteFactor?.filter( q => q["MANDATORY_YN"] == "Y");
            if(mandatories?.length > 0) {
                let currFactors = this.$refs.idGrid2.getData();

                await this.wait(500);
                let mandatoriesNotExists = mandatories.filter(q => currFactors.findIndex(w=> w["THR_NOTE_FACTOR_PK"] == q["PK"]) < 0   );
                

                for(let idx in mandatoriesNotExists) {
                    let factor = mandatoriesNotExists[idx];
                    this.$refs.idGrid2.onAdd({
                        SEQ: this.$refs.idGrid2.getData().length + 1 ,
                        THR_NOTE_FACTOR_PK: factor.PK,
                        MANDATORY_YN: 'Y'
                    }, true);
                }

                
            }
        },
     
        getParameter() {
            let pa = [
                this.selectedCompany, this.selectedYear
            ];
            return pa;
        },

        async onSearch(){
            this.dso.para = this.getParameter();
            this.$refs.idGrid.onSearch(this.dso);
        },

        async onSave() {
            if(this.selectedNotePeriod.MANAGER_PK == null) {
                this.showNotification("warning", this.$t("please_select_manager"), '');
                return ;
            }

            if(!this.isValid()) return;

            if(this.selectedNotePeriod._rowstatus !=='i' && this.selectedNotePeriod._rowstatus !=='d'){
                this.selectedNotePeriod._rowstatus = 'u';
            }
            
            this.dsoGetPeriodInfo.para1 = [ this.selectedNotePeriod.THR_NOTE_MONTHLY_PERIOD_PK, this.user.THR_ABEMP_PK ];
            this.dsoGetPeriodInfo.data = {...this.selectedNotePeriod};

            const result = await this._dsoCall(this.dsoGetPeriodInfo, 'update', true);
            if(result) {
                this.selectedNotePeriod = {...result};

                await this.onSaveFactor();

                if(this.selectedNotePeriod.PK == null) {
                    this.selectedNotePeriod._rowstatus = 'i';
                }

                await this.onCheckButton();
            } 
        },

        async onDelete(){
            this.selectedNotePeriod._rowstatus ='d';
            await this.onSave();
            await this.onGetPeriodDetail();
        },

        getManager(){
            if(this.selectedNotePeriod.STATUS == "00") {
                this.$refs.employeeDialog.dialogIsShow = true;
            }
            
        },

        onAddManager(data) {
            if(data) {
                this.selectedNotePeriod.MANAGER_PK = data.THR_EMP_PK
                this.selectedNotePeriod.MANAGER_NM  = data.THR_EMP_PK ? `${data["EMP_ID"]} - ${data["FULL_NAME"]}` : "";
                this.selectedNotePeriod.MANAGER_POS = data.POS_TYPE
            }
        },

        async onAddFactor(){
            if(this.selectedNotePeriod.THR_NOTE_MONTHLY_PERIOD_PK) {
                let data = {
                    SEQ: this.$refs.idGrid2.getData().length + 1 
                };
                this.$refs.idGrid2.onAdd(data, true);
            } else {
                this.showNotification("warning", this.$t("please_select_note_period"), '');
            }
        },

        async onSaveFactor() {
            if(this.selectedNotePeriod.PK) {
                this.$refs.idGrid2.onSetAll("THR_NOTE_MONTHLY_PERIOD_PK", this.selectedNotePeriod.THR_NOTE_MONTHLY_PERIOD_PK, false);
                this.$refs.idGrid2.onSetAll("THR_NOTE_MONTHLY_EMP_PK", this.selectedNotePeriod.THR_NOTE_MONTHLY_EMP_PK, false);
                this.$refs.idGrid2.onSetAll("THR_EMP_PK", this.selectedNotePeriod.THR_EMP_PK, false);

                this.dsoGetPeriodInfoDetail.para = [ this.selectedNotePeriod.THR_NOTE_MONTHLY_PERIOD_PK, this.user.THR_ABEMP_PK ];
                await this.$refs.idGrid2.onSave(this.dsoGetPeriodInfoDetail, false);
            }
        },

        onDeleteFactor(){
            this.$refs.idGrid2.onSetMarkedDelete(true);
        },

        onUnDeleteFactor(){
            this.$refs.idGrid2.onSetMarkedDelete(false);
        },

        async onConfirm(){

            // if(this.$refs.idGrid2.getData().length <= 0  && this.selectedNotePeriod._rowstatus != 'd') {
            //     this.showNotification("warning", this.$t("please_input_factor"), '');
            //     return ;
            // }

            let factors = this.$refs.idGrid2.getData();
            if(factors.findIndex(q => q["_rowstatus"] == 'i') >= 0) {
                this.showNotification("warning", this.$t("please_save_data_before_confirm"), '');
                return ;
            }

            this.dsoConfirm.para = [ this.selectedNotePeriod.THR_NOTE_MONTHLY_EMP_PK,  this.confirmAction];

            const result = await this._dsoCall(this.dsoConfirm, 'process', true);
            if(result) {
                await this.onGetPeriodInfo(this.selectedPeriod);
                await this.onCheckButton();
            } 
        },

        isValid() {

            if(this.selectedNotePeriod.REMARK_EMP?.length > 1000) {
                this.showNotification("warning", this.$t("remark_by_emp_cannot_larger_then_1000_character"), '');
                return false;
            }

            if(this.selectedNotePeriod.REMARK_MNG?.length > 1000) {
                this.showNotification("warning", this.$t("remark_by_mng_cannot_larger_then_1000_character"), '');
                return false;
            }

            let details = this.$refs.idGrid2.getData();

            if(details?.length > 0) {
                let idx = 0;
                for(let q of details) {
                    if(q.DESCRIPTION?.length > 1000) {
                        this.showNotification("warning", `${this.$t('row')} ${idx+1}: ${this.$t("description_cannot_larger_then_1000_character")}` , '');
                        return false;
                    }

                    if(q.MANAGER_FEEDBACK?.length > 1000) {
                        this.showNotification("warning", `${this.$t('row')} ${idx+1}: ${this.$t("feedback_cannot_larger_then_1000_character")}` , '');
                        return false;
                    }

                    idx++;
                }
            }

            return true;
        },

        async onCheckButton(){
            //check hr code HR0306
            if(this.selectedNotePeriod) {
                switch(this.selectedNotePeriod.STATUS) {
                    case '00': { //save
                        this.isDisableSave = false;
                        this.isDisableDelete = false;
                        this.isDisableConfirm = false;
                        this.isDisableCancel = true;
                        break;
                    }
                    case '10': {//user confirm
                        this.isDisableSave = true;
                        this.isDisableDelete = true;
                        this.isDisableConfirm = true;
                        this.isDisableCancel = false;
                        break;
                    }
                    case '20': {// manager review
                        this.isDisableSave = true;
                        this.isDisableDelete = true;
                        this.isDisableConfirm = true;
                        this.isDisableCancel = true;
                        break;
                    }
                    case '30': {// manager confirm
                        this.isDisableSave = true;
                        this.isDisableDelete = true;
                        this.isDisableConfirm = true;
                        this.isDisableCancel = true;
                        break;
                    }
                    case '40': {// manager cancel
                        this.isDisableSave = false;
                        this.isDisableDelete = false;
                        this.isDisableConfirm = true;
                        this.isDisableCancel = true;
                        break;
                    }
                    default: {
                        this.isDisableSave = false;
                        this.isDisableDelete = false;
                        this.isDisableConfirm = false;
                        this.isDisableCancel = true;
                    }
                }

                if(this.selectedNotePeriod.EXCEPTION_YN == 'Y') {
                    this.isDisableSave = true;
                    this.isDisableDelete = true;
                    this.isDisableConfirm = true;
                    this.isDisableCancel = true;   
                }
            }
        },

        async onPrint(){},
    },
}
</script>
<style scoped>
div[disabled="disabled"] :deep() div.v-text-field__slot input {
    color: black !important;
}

div[disabled="disabled"] :deep() div.v-text-field__slot textarea {
    color: black !important;
}

</style>