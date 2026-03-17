<template>
  <JqxSplitter 
        :width="'100%'" :height="'98%'" :panels="[{ size: 520 }]">
        <div class="splitter-panel">
            <GwGridLayout dense colsPerRow="4" class="mx-0 my-0 overflow-y-hidden overflow-x-hidden" :width="'98%'" :noPadding="true" @callBackHeight="gridHeight = _calculateHeight($event,29)"  align="start">
                <GwFlexBox colspan="12"  justify="start" >
                    <v-sheet class="mx-1 py-1" width="96%">
                        <GwFlexBox  justify="start" :noWrap="true">
                            <span style="font-weight: bold; color:rgb(var(--primary-color-start))" class="text-decoration-underline text-h5">{{$t('note_period')}} </span>
                            <v-spacer></v-spacer>
                            <BaseDatePicker :clearable="false" colspan="1" default year dense outlined :label="$t('year')" v-model="selectedYear" style="width: 120px!important" class="mx-6"/>
                        </GwFlexBox>
                    </v-sheet>
                    <v-sheet class="mx-1" width="96%">
                        <BaseGridView :headertype="1" ref='idGrid'  colspan="12"
                            :height="gridHeight" :header="header" 
                            :editable="true" :id="'idGrid'"  
                            @cellClick="cellClickPeriod"
                        ></BaseGridView>
                        <v-divider  class="mx-0" ></v-divider>
                    </v-sheet>


                    <v-sheet class="mx-1 py-1" width="96%">
                        <GwFlexBox  justify="start" :noWrap="true" align="center">
                            <span style="font-weight: bold; color:rgb(var(--primary-color-start))" class="text-decoration-underline text-h5">{{$t('employee_list')}} </span>
                            <v-spacer></v-spacer>
                            <v-radio-group v-model="selectedType" class="px-1 " row dense hide-details="" justify="space-between">
                                <v-radio :label="$t('registered')" value="01" color="black" ></v-radio>
                                <v-radio :label="$t('not_register')" value="02" color="black" ></v-radio>
                            </v-radio-group>
                        </GwFlexBox>
                    </v-sheet>
                    <v-sheet class="mx-1" width="96%">
                        <BaseGridView :headertype="1" ref='idGrid2'  colspan="12"
                            :height="gridHeight2" :header="header2" 
                            :editable="true" :id="'idGrid2'"  
                            @cellDblClick="cellDblClickEmp"
                        ></BaseGridView>
                    </v-sheet>
                </GwFlexBox>
            </GwGridLayout>
        </div>
        <div class="splitter-panel">
            <GwGridLayout dense colsPerRow="4" class="mx-0 my-0 overflow-y-hidden overflow-x-hidden" :width="'98%'" :noPadding="true"   align="start">
                <GwGridLayout colspan="12" dense child colsPerRow="4" :containerHeight="infoHeight"
                    align="start" :noPadding="true" class=" overflow-x-hidden"
                >
                    <GwFlexBox colspan="12"  justify="start">
                        <v-sheet class="px-1 py-1 pb-4" width="98%">
                            <GwFlexBox colspan="2"  class="py-1" justify="end" :noWrap="true">
                                <span  style="font-weight: bold; color:red" class="text-h6 px-4">{{$t('period')}}: </span>
                                <span  style="font-weight: bold; color:red" class="text-h6 px-4">{{selectedNotePeriod.NAME}} </span>
                                <v-spacer></v-spacer>
                                <span colspan="12" style="font-weight: bold; color:blue" class="text-h6 px-4">{{selectedNotePeriod.EMP_ID}} - {{selectedNotePeriod.FULL_NAME}} </span>
                                <v-spacer></v-spacer>
                                <span colspan="12" style="font-weight: bold; color:red" class="text-h6 px-4">{{selectedNotePeriod.STATUS_NM}} </span>
                                <BaseButton btn_type="icon" icon_type="save" :btn_text="$t('save')" :disabled="isProcessing || isDisableSave" @onclick="onProcessConfirm('SAVE', onSave)"/>
                                <BaseButton btn_type="icon" icon_type="delete" :btn_text="$t('delete')" :disabled="isProcessing || isDisableDelete" @onclick="onProcessConfirm('DELETE', onDelete)"/>
                                <BaseButton btn_type="icon" icon_type="confirm" :btn_text="$t('confirm')" :disabled="isProcessing || isDisableConfirm" @onclick="confirmAction = 'CONFIRM'; onProcessConfirm('CONFIRM', onConfirm)"/>
                                <BaseButton btn_type="icon" icon_type="cancel" :btn_text="$t('cancel')" :disabled="isProcessing || isDisableCancel" @onclick="confirmAction = 'CANCEL'; onProcessConfirm('CANCEL', onConfirm)"/>
                            </GwFlexBox>
                        </v-sheet>

                        <v-sheet width="30%" class="px-1">
                            <GwFlexBox  justify="start"  :noWrap="true">
                                <v-sheet class="pr-1 py-1 mr-6" width="50%">
                                    <BaseInput outlined :clearable="false" :label="$t('note_period')" v-model="selectedNotePeriod.PERIOD" disabled  ></BaseInput>
                                </v-sheet>
                                <v-sheet class="pl-1 py-1" width="50%">
                                    <BaseInput outlined :clearable="false" :label="$t('register_period')" v-model="selectedNotePeriod.REGISTER_PERIOD" disabled ></BaseInput>
                                </v-sheet>
                            </GwFlexBox>

                            <v-textarea outlined :label="$t('note_for_mng')"
                                rows="6" :height="textareaHeght-25" disabled
                                style="width:100%" no-resize
                                class="py-1"
                                dense v-model="selectedNotePeriod.NOTE_FOR_MNG"
                                counter="1000"  :counter-value="v => v? v.length : 0"
                            ></v-textarea>
                        </v-sheet>
                        <v-divider vertical class="ml-7 mr-0"></v-divider>
                        <v-sheet width="65%" class="px-1">
                            <GwFlexBox  justify="start"  :noWrap="true">
                                <v-sheet class="px-1 py-1  mr-6" width="55%">
                                    <BaseInput outlined :clearable="false" :label="$t('manager')" v-model="selectedNotePeriod.MANAGER_NM"  disabled mandatory></BaseInput>
                                </v-sheet>
                                <v-sheet class="px-1 py-1 mr-6" width="25%">
                                    <BaseInput outlined :clearable="false" :label="$t('manager_position')" v-model="selectedNotePeriod.MANAGER_POS" disabled mandatory></BaseInput>
                                </v-sheet>
                                <v-sheet class="px-1 py-1 mr-6" width="25%">
                                    <BaseInput outlined :clearable="false" :label="$t('manager_feedback_time')" v-model="selectedNotePeriod.MANAGER_FEEDBACK_TIME" disabled mandatory></BaseInput>
                                </v-sheet>
                            </GwFlexBox>

                            <GwFlexBox  justify="start"  :noWrap="true">
                                <v-sheet class="px-1 py-1 mr-6" width="50%">
                                    <v-textarea outlined :label="$t('remark_by_emp')"
                                        rows="6" :height="textareaHeght-25" readonly
                                        style="width:100%" no-resize
                                        class="py-1 "
                                        dense v-model="selectedNotePeriod.REMARK_EMP"
                                        counter="1000"  :counter-value="v => v? v.length : 0"
                                    ></v-textarea>
                                </v-sheet>
                                <v-sheet class="px-1 py-1  mr-6" width="50%">
                                    <v-textarea outlined :label="$t('remark_by_manager')"
                                        rows="6" :height="textareaHeght-25"  
                                        style="width:100%" no-resize
                                        class="py-1 "
                                        background-color="yellow lighten-3"
                                        dense v-model="selectedNotePeriod.REMARK_MNG"
                                        counter="1000"  :counter-value="v => v? v.length : 0"
                                    ></v-textarea>
                                </v-sheet>
                                
                            </GwFlexBox>

                        </v-sheet>
                    </GwFlexBox>
                </GwGridLayout>

                <GwGridLayout colspan="12" dense child colsPerRow="4" :percentHeight="63" 
                    align="start" :noPadding="true" class="overflow-y-hidden overflow-x-hidden"
                >
                    <v-row no-gutters colspan="12" class="mx-4 py-1">
                        <span style="font-weight: bold; color:rgb(var(--primary-color-start))" class="text-decoration-underline text-h5">{{$t('factor_note')}} </span>
                        <v-spacer></v-spacer>
                        <BaseButton btn_type="icon" icon_type="add" :btn_text="$t('add')" :disabled="isProcessing" @onclick="onAddFactor"/>
                        <BaseButton btn_type="icon" icon_type="delete" :btn_text="$t('delete')" :disabled="isProcessing" @onclick="onDeleteFactor"/>
                        <BaseButton btn_type="icon" icon_type="undelete" :btn_text="$t('undelete')" :disabled="isProcessing" @onclick="onUnDeleteFactor"/>
                    </v-row>

                    <v-row no-gutters class="mx-2 mr-6 py-1" colspan="12">
                        <BaseGridView :headertype="1" ref='idGrid3'  colspan="12"
                            :height="gridHeight3" :header="header3" 
                            :editable="true" :id="'idGrid3'"  
                            @row-updated="cellChanged3" 
                        ></BaseGridView>
                    </v-row>
                   
                </GwGridLayout>

                
            </GwGridLayout>
        </div>
    </JqxSplitter>
</template>

<script>
import moment from 'moment';
import JqxSplitter from 'jqwidgets-scripts/jqwidgets-vue/vue_jqxsplitter.vue';
export default {
    layout: 'default',
    middleware: 'user',
    components:{
        JqxSplitter
    },

    data: () => ({
        header:[],
        header2:[],
        header3:[],

        isDisableSave: false,
        isDisableDelete: false,
        isDisableConfirm: false,
        isDisableCancel: false,
        confirmAction: null,

        gridHeight: 0,
        selectedYear:null,
        selectedPeriod: null,
        selectedEmp: null,
        selectedNotePeriod: {
            PK: null,
            NAME: 'name',
            STATUS: 'status'
        },
        selectedType: '01',

        dsoGetPeriod: {
            type: 'grid',
            selpro: 'hr_sel_1050140_note_period',
        },

        dsoGetFactor: {
            type: 'grid',
            selpro: 'hr_sel_1050130_note_factor',
        },

        dsoGetEmployeeList:{
            type: 'grid',
            selpro: 'hr_sel_1050140_emp_list',
        },

        dsoGetPeriodInfo: {
            type: 'control',
            selpro: 'hr_sel_1050140_note_info',
            updpro: 'hr_upd_1050140_note_info',
            elname: [
                "_rowstatus", 'PK', 'THR_NOTE_MONTHLY_PERIOD_PK', 'THR_EMP_PK', 'MANAGER_PK', 'REMARK_MNG'
            ],
            requirecol: [
                'THR_NOTE_MONTHLY_PERIOD_PK', "THR_EMP_PK", 'MANAGER_PK', 'REMARK_MNG'
            ]
        },

        dsoGetPeriodInfoDetail: {
            type: 'grid',
            selpro: 'hr_sel_1050140_note_info_d',
            updpro: 'hr_upd_1050140_note_info_d',
            elname: [
                "_rowstatus", 'PK', 'THR_NOTE_MONTHLY_PERIOD_PK', 'THR_NOTE_MONTHLY_EMP_PK', 'THR_EMP_PK', 'THR_NOTE_FACTOR_PK', 'DESCRIPTION', 'MANAGER_FEEDBACK', 'SEQ'
            ],
            requirecol: [
                'THR_NOTE_MONTHLY_PERIOD_PK', 'THR_NOTE_MONTHLY_EMP_PK', "THR_EMP_PK", 'THR_NOTE_FACTOR_PK',  'MANAGER_FEEDBACK'
            ]
        },

        dsoConfirm: {
            type: "process",
            updpro: 'hr_pro_1050140_confirm',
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
        selectedType: function(value) {
            if(value && this.selectedPeriod) {
                setTimeout(() => {
                    this.onGetEmployeeList();
                }, 100);
            }
        }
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
        gridHeight2: function() {
            return this.gridHeight*2
        },
        gridHeight3: function() {
            return this.gridHeight*2
        },
    },

    async created() {
        this.prepareCommonData();
    },

    methods: {
        async prepareCommonData(){

            this.header = [
                { title: ("seq" )     , field:"SEQ"        , editable: false  , type: "", width:'8%' , alignment:"center", fixed:true},
                { title: ("title" )     , field:"NAME"        , editable: false  , type: "", width:'35%', fixed:true},
                { title: ("not_register" )     , field:"NOT_REGISTER"        , editable: false  , type: "number", width:'15%'},
                { title: ("registered" )     , field:"REGISTERED"        , editable: false  , type: "number", width:'15%'},
                { title: ("employee_confirm" )     , field:"EMPLOYEE_CONFIRM"        , editable: false  , type: "number", width:'15%'},
                { title: ("manager_confirm" )     , field:"MANAGER_CONFIRM"        , editable: false  , type: "number", width:'15%'},

                { title: ("." )     , field:"PK" , editable: false  , type: "", visible:false},
            ];

            this.header2 = [
               { title: ("seq" )     , field:"INDEX"        , editable: false  , type: "", width:'8%' , alignment:"center", fixed:true},
               { title: ("organization" )     , field:"ORG_NM"        , editable: false  , type: "", width:'20%', fixed:true},
                { title: ("emp_id" )     , field:"EMP_ID"        , editable: false  , type: "", width:100, fixed:true},
               { title: ("full_name" )     , field:"FULL_NAME"        , editable: false  , type: "", width:150, fixed:true},
               { title: ("remark_emp" )     , field:"REMARK_EMP"        , editable: false  , type: "", width:'20%'},
               { title: ("remark_mng" )     , field:"REMARK_MNG"        , editable: false  , type: "", width:'20%'},
               { title: ("status" )     , field:"STATUS_NM"        , editable: false  , type: "", width:'10%'},

               { title: ("." )     , field:"PK" , editable: false  , type: "", visible:false},
            ];

            this.createHeaderFactor() ;
        },

        async createHeaderFactor() {
            if(this.selectedNotePeriod.THR_NOTE_MONTHLY_PERIOD_PK) {
                await this.onGetFactorList();
            }

            this.header3 = [
               { title: ("seq" )     , field:"SEQ"        , editable: true  , type: "", width:'10%' , fixed:true, alignment:"center"},
               { title: ("factor"), field: "THR_NOTE_FACTOR_PK", editable: true, type: "list", datasource: { KEY: 'PK', VALUE: 'NAME', data: this.lstNoteFactor } , width:'20%', fixed:true},

               { title: ("mandatory_yn" )     , field:"MANDATORY_YN" , editable: false , width:'10%' , type: "boolean"},
               { title: ("description" )     , field:"DESCRIPTION" , editable: true  , type: "", width:'30%'},
               { title: ("manager_feedback" )     , field:"MANAGER_FEEDBACK" , editable: true  , type: "", width:'30%', cellclassname: this.cellClassName},

               { title: ("." )     , field:"PK" , editable: false  , type: "", visible:false},
               { title: ("." )     , field:"THR_NOTE_MONTHLY_PERIOD_PK" , editable: false  , type: "", visible:false},
               { title: ("." )     , field:"THR_NOTE_MONTHLY_EMP_PK" , editable: false  , type: "", visible:false},
               { title: ("." )     , field:"THR_EMP_PK" , editable: false  , type: "", visible:false},
            ];
        },

        cellClassName(row, columnfield, value, rowdata) {
            return 'manager1050140';
        },

        async onGetFactorList(){
            this.dsoGetFactor.para = [this.selectedNotePeriod.TCO_COMPANY_PK, this.selectedNotePeriod.FROM_DT, this.selectedNotePeriod.TO_DT];
            const result = await this._dsoCall(this.dsoGetFactor, 'select', false);
            if(result && result.length > 0) {
                this.lstNoteFactor = [...result];
            } 
        },

        async onGetNotePeriod(){
            this.dsoGetPeriod.para = [this.user.TCO_COMPANY_PK, this.selectedYear, this.user.THR_ABEMP_PK];
            this.$refs.idGrid.onSearch(this.dsoGetPeriod);
        },

        cellClickPeriod(data){
            this.selectedPeriod = {...data.data};
            this.onGetEmployeeList();
        },

        async onGetEmployeeList() {
            this.dsoGetEmployeeList.para = [this.selectedPeriod.PK, this.user.THR_ABEMP_PK, this.selectedType];
            this.$refs.idGrid2.onSearch(this.dsoGetEmployeeList);
        },

        cellDblClickEmp(data){
            this.selectedEmp = {...data.data};
            this.onGetPeriodInfo(this.selectedEmp);
        },

        cellChanged3(args, rowData) {
            let column = args.datafield;
            let rowIdx = args.rowindex;

            //chặn ko cho manager chỉnh dòng của user
            if(column != "MANAGER_FEEDBACK" && rowData.ADD_BY == 'EMP') {
                this.showNotification("warning", this.$t("cannot_modify_row_of_employee"), '');
                this.$refs.idGrid3.onSet(column, args.oldvalue, false, rowIdx);
                return;
            }

            if(column == "THR_NOTE_FACTOR_PK" ) {
                let _factor = this.lstNoteFactor.find(q => q.PK == rowData.THR_NOTE_FACTOR_PK);
                try {
                    this.$refs.idGrid3.onSet("MANDATORY_YN", _factor.MANDATORY_YN, true, rowIdx);
                } catch{}
                
            }
        },

        async onGetPeriodInfo(data) {
            this.dsoGetPeriodInfo.para = [ data.THR_NOTE_MONTHLY_PERIOD_PK, data.THR_EMP_PK, this.user.THR_ABEMP_PK  ];
            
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
            this.dsoGetPeriodInfoDetail.para = [ this.selectedNotePeriod.THR_NOTE_MONTHLY_PERIOD_PK, this.selectedNotePeriod.THR_EMP_PK ];
            await this.$refs.idGrid3.onSearch(this.dsoGetPeriodInfoDetail);

            //exception da loai tu ben list unregister roi
            if(this.selectedNotePeriod.STATUS == "00" || this.selectedNotePeriod.STATUS == null /*&& this.selectedNotePeriod.EXCEPTION_YN == "N"*/ ) {
                this.onLoadMandatoryFactor();
            }
        },

        async onLoadMandatoryFactor(){
            
            let mandatories = this.lstNoteFactor?.filter( q => q["MANDATORY_YN"] == "Y");
            //console.log(mandatories);
            if(mandatories?.length > 0) {
                let currFactors = this.$refs.idGrid3.getData();

                

                await this.wait(500);
                let mandatoriesNotExists = mandatories.filter(q => currFactors.findIndex(w=> w["THR_NOTE_FACTOR_PK"] == q["PK"]) < 0   );
                

                for(let idx in mandatoriesNotExists) {
                    let factor = mandatoriesNotExists[idx];
                    this.$refs.idGrid3.onAdd({
                        SEQ: this.$refs.idGrid3.getData().length + 1 ,
                        THR_NOTE_FACTOR_PK: factor.PK,
                        MANDATORY_YN: 'Y'
                    }, true);
                }

                
            }
        },

        async onSave() {
           
           //vng-207 20230511 ko check neu ko nhap factor nua
            // if(this.$refs.idGrid3.getData().length <= 0 && this.selectedNotePeriod._rowstatus != 'd' ) {
            //     this.showNotification("warning", this.$t("please_input_factor"), '');
            //     return ;
            // }

            if(!this.isValid()) return;

            if(this.selectedNotePeriod._rowstatus !=='i' && this.selectedNotePeriod._rowstatus !=='d'){
                this.selectedNotePeriod._rowstatus = 'u';
            }
            this.dsoGetPeriodInfo.para1 = [ this.selectedNotePeriod.THR_NOTE_MONTHLY_PERIOD_PK, this.selectedNotePeriod.THR_EMP_PK,  this.user.THR_ABEMP_PK   ];
            this.dsoGetPeriodInfo.data = {...this.selectedNotePeriod};

            const result = await this._dsoCall(this.dsoGetPeriodInfo, 'update', true);
            if(result) {
                this.selectedNotePeriod = {...result};

                await this.onSaveFactor();

                await this.onCheckButton();
            } 
        },

        async onDelete(){
            this.selectedNotePeriod._rowstatus ='d';
            await this.onSave();
            await this.onGetPeriodDetail();
        },

        async onAddFactor(){
            if(this.selectedNotePeriod.THR_NOTE_MONTHLY_PERIOD_PK) {
                let data = {
                    SEQ: this.$refs.idGrid3.getData().length + 1 
                    , ADD_BY: 'MNG'
                };
                this.$refs.idGrid3.onAdd(data, true);
            } else {
                this.showNotification("warning", this.$t("please_select_note_period"), '');
            }
        },

        async onSaveFactor() {
            if(this.selectedNotePeriod.PK) {
                this.$refs.idGrid3.onSetAll("THR_NOTE_MONTHLY_PERIOD_PK", this.selectedNotePeriod.THR_NOTE_MONTHLY_PERIOD_PK, false);
                this.$refs.idGrid3.onSetAll("THR_NOTE_MONTHLY_EMP_PK", this.selectedNotePeriod.THR_NOTE_MONTHLY_EMP_PK, false);
                this.$refs.idGrid3.onSetAll("THR_EMP_PK", this.selectedNotePeriod.THR_EMP_PK, false);

                this.dsoGetPeriodInfoDetail.para = [ this.selectedNotePeriod.THR_NOTE_MONTHLY_PERIOD_PK, this.selectedNotePeriod.THR_EMP_PK ];
                await this.$refs.idGrid3.onSave(this.dsoGetPeriodInfoDetail, false);
            }
        },

        onDeleteFactor(){
            this.$refs.idGrid3.onSetMarkedDelete(true);
        },

        onUnDeleteFactor(){
            this.$refs.idGrid3.onSetMarkedDelete(false);
        },

        async onConfirm(){
            let factors = this.$refs.idGrid3.getData();
            if(factors.findIndex(q => q["_rowstatus"] == 'i') >= 0) {
                this.showNotification("warning", this.$t("please_save_data_before_confirm"), '');
                return ;
            }


            this.dsoConfirm.para = [ this.selectedNotePeriod.THR_NOTE_MONTHLY_EMP_PK,  this.confirmAction];

            const result = await this._dsoCall(this.dsoConfirm, 'process', true);
            if(result) {
                await this.onGetPeriodInfo(this.selectedNotePeriod);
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

            let details = this.$refs.idGrid3.getData();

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
                        this.isDisableCancel = false;
                        break;
                    }
                    case '10': //user confirm
                    case '20': {// manager review
                        this.isDisableSave = false;
                        this.isDisableDelete = false;
                        this.isDisableConfirm = false;
                        this.isDisableCancel = true;
                        break;
                    }
                    case '30': {// manager confirm
                        this.isDisableSave = true;
                        this.isDisableDelete = true;
                        this.isDisableConfirm = true;
                        this.isDisableCancel = false;
                        break;
                    }
                    case '40': {// manager cancel
                        this.isDisableSave = false;
                        this.isDisableDelete = false;
                        this.isDisableConfirm = false;
                        this.isDisableCancel = true;
                        break;
                    }
                    default: {
                        this.isDisableSave = false;
                        this.isDisableDelete = true;
                        this.isDisableConfirm = true;
                        this.isDisableCancel = true;
                    }
                }
            }
        },


    }

}
</script>
<style scoped>
div[readonly="readonly"] :deep() div.v-input__slot  {
    background-color: #FFF9C4!important
}

div[disabled="disabled"] :deep() div.v-text-field__slot input {
    color: black !important;
    /* font-size: smaller;
    font-weight: bold; */
}

div[disabled="disabled"] :deep() div.v-text-field__slot textarea {
    color: black !important;
}
</style>

<style>
.manager1050140 {
    background-color: #FFF9C4 !important
};
</style>