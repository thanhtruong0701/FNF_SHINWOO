<template>
  <JqxSplitter 
        :width="'100%'" :height="'98%'" :panels="[{ size: 550 }]">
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
                            :height="180" :header="header" 
                            :editable="true" :id="'idGrid'"  
                            @cellClick="cellClickPeriod" :rowsheight="25"
                        ></BaseGridView>
                        <v-divider  class="mx-0" ></v-divider>
                    </v-sheet>

                    
                    <v-sheet class="mx-1 py-1" width="96%">
                        <v-row no-gutters align="center">
                            <v-col cols="12" lg="6">
                                <BaseSelect :outlined="true" :label="$t('register_type')" v-model="selectedType" :lstData="lstType" item-text="NAME" item-value="CODE"    class="px-1 pr-0 " />
                            </v-col>
                            <v-col cols="12" lg="6" >
                                <v-row no-gutters justify="end">
                                    <BaseButton btn_type="default" icon_type="confirm" :btn_text="$t('confirm')" :disabled="isProcessing || isDisableConfirmGrid" @onclick="confirmActionGrid = 'CONFIRM'; onProcessConfirm('CONFIRM', onConfirmGridEmp)" style="height: 24px !important"/>
                                    <BaseButton btn_type="default" icon_type="cancel" :btn_text="$t('cancel')" :disabled="isProcessing || isDisableCancelGrid" @onclick="confirmActionGrid = 'CANCEL'; onProcessConfirm('CANCEL', onConfirmGridEmp)"  style="height: 24px !important"/>    
                                </v-row>
                                
                            </v-col>
                        </v-row>
                    </v-sheet>
                    <v-sheet class="mx-1 py-1" width="96%">

                        <v-row no-gutters align="center">
                            <v-col cols="12" lg="6">
                                <BaseInput outlined :clearable="false" :label="$t('handover')" v-model="selectedHandoverMulti"  readonly @click="getManagerEmpList" class="px-1 " style="width: 100%"></BaseInput>
                            </v-col>
                            <v-col cols="12" lg="6" >
                                <v-row no-gutters justify="end">
                                    <BaseButton btn_type="default" icon_type="confirm" :btn_text="$t('hand_over')" @onclick="onHandoverConfirm"  style="height: 24px !important"/>
                                </v-row>
                                
                            </v-col>
                        </v-row>
                    </v-sheet>

                   

                    <v-sheet class="mx-1 py-1" width="96%">
                        <v-row no-gutters class="px-1">
                            <BaseCheckbox v-model="isSelectAll"  :true-value="true" :false-value="false" :label="$t('select_all')"/>
                            <v-spacer></v-spacer>
                        </v-row>
                    </v-sheet>
                    

                    <v-sheet class="mx-1" width="96%">
                        <BaseGridView :headertype="1" ref='idGrid2'  colspan="12"
                            :height="gridHeight2" :header="header2" 
                            :editable="true" :id="'idGrid2'"  :rowsheight="25"
                            :selectionmode="'multiplerowsextended'"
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
                                <span colspan="12" style="font-weight: bold; color:red" class="text-h6 px-4">{{selectedNotePeriod.STATUS_NM}} </span>
                                <BaseButton btn_type="icon" icon_type="save" :btn_text="$t('save')" :disabled="isProcessing || isDisableSave" @onclick="onProcessConfirm('SAVE', onSave)"/>
                                <BaseButton btn_type="icon" icon_type="delete" :btn_text="$t('delete')" :disabled="isProcessing || isDisableDelete" @onclick="onProcessConfirm('DELETE', onDelete)"/>
                                <BaseButton btn_type="icon" icon_type="confirm" :btn_text="$t('confirm')" :disabled="isProcessing || isDisableConfirm" @onclick="confirmAction = 'CONFIRM'; onProcessConfirm('CONFIRM', onConfirm)"/>
                                <BaseButton btn_type="icon" icon_type="cancel" :btn_text="$t('cancel')" :disabled="isProcessing || isDisableCancel" @onclick="confirmAction = 'CANCEL'; onProcessConfirm('CANCEL', onConfirm)"/>
                            </GwFlexBox>
                        </v-sheet>
                    </GwFlexBox>

                    <v-row no-gutters colspan="12" align="start" justify="start">
                        <v-col cols="12" lg="2" align="start" justify="start">
                            <BasePhoto v-model="selectedNotePeriod.PHOTO_PK" readonly  ref="photo" :view_origin="false" :width="140" :height="160"></BasePhoto>
                        </v-col>
                        <v-col cols="12" lg="3" class="" >
                            <v-sheet width="100%" class="py-2">
                                <span style="font-weight: bold; color:blue; font-size: small">{{selectedNotePeriod.EMP_ID}} - {{selectedNotePeriod.FULL_NAME}} </span>
                            </v-sheet>

                            <v-sheet width="100%" class="py-2">
                                <span style="font-weight: bold; font-size: small"> {{$t('org_nm')}}: </span>
                                <span style="font-weight: bold; color:blue; font-size: small"> {{selectedNotePeriod.ORG_ID}} - {{selectedNotePeriod.ORG_NM}}</span>
                            </v-sheet>

                            <v-sheet width="100%" class="py-2">
                                <span style="font-weight: bold; font-size: small">{{$t('position')}}: </span>
                                <span style="font-weight: bold; color:blue; font-size: small"> {{selectedNotePeriod.POS_TYPE}}</span>
                            </v-sheet>

                            <v-sheet width="100%" class="py-2">
                                <span style="font-weight: bold; font-size: small">{{$t('job')}}: </span>
                                <span style="font-weight: bold; color:blue; font-size: small"> {{selectedNotePeriod.JOB_TYPE}}</span>
                            </v-sheet>

                            <v-sheet width="100%" class="py-2">
                                <span style="font-weight: bold; font-size: small">{{$t('join_dt')}}: </span>
                                <span style="font-weight: bold; color:blue; font-size: small"> {{selectedNotePeriod.JOIN_DT}}</span>
                            </v-sheet>
                        </v-col>
                        <v-col cols="12" lg="7" class="">
                            <v-row no-gutters>
                                <v-col cols="12" lg="4">
                                    <GwFlexBox  justify="start">
                                        <v-sheet class="px-4 py-1" width="100%">
                                            <BaseInput outlined :clearable="false" :label="$t('leadership')" v-model="selectedNotePeriod.MANAGER_NM"  readonly mandatory></BaseInput>
                                        </v-sheet>
                                        <v-sheet class="px-4 py-1" width="100%">
                                            <v-textarea outlined :label="$t('period_note')"
                                                rows="6" :height="textareaHeght" readonly
                                                style="width:100%" no-resize
                                                class="py-1"
                                                dense v-model="selectedNotePeriod.NOTE"
                                                counter="1000"  :counter-value="v => v? v.length : 0"
                                            ></v-textarea>
                                        </v-sheet>
                                    </GwFlexBox>
                                </v-col>
                                <v-col cols="12" lg="7">
                                    <v-row no-gutters>
                                        <v-col cols="12" lg="6">
                                            <BaseInput outlined :clearable="false" :label="$t('handover')" v-model="selectedNotePeriod.HANDOVER_NM"  readonly @click="getManager" class="px-4 py-1" mandatory ></BaseInput>
                                        </v-col>
                                        <v-col cols="12" lg="6">
                                            <BaseInput outlined :clearable="false" :label="$t('feedback_time')" v-model="selectedNotePeriod.MANAGER_FEEDBACK_TIME"  disabled class="px-4 py-1" mandatory></BaseInput>
                                        </v-col>
                                    </v-row>
                                    <v-row no-gutters class="mx-4 py-1">
                                        <v-textarea outlined :label="$t('feedback')"
                                            rows="6" :height="textareaHeght"
                                            style="width:100%" no-resize
                                            class="py-1"
                                            background-color="yellow lighten-3"
                                            dense v-model="selectedNotePeriod.REMARK_MNG"
                                            counter="1000"  :counter-value="v => v? v.length : 0"
                                        >
                                        </v-textarea>
                                        <!-- <BaseTextarea  outlined :label="$t('feedback')" rows="6" :height="textareaHeght"
                                            v-model="selectedNotePeriod.REMARK_MNG"
                                            style="width:100%" no-resize mandatory
                                            class="py-1"
                                        /> -->
                                    </v-row>
                                    
                                </v-col>
                            </v-row>
                        </v-col>
                    </v-row>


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
            <employee-dialog ref="employeeDialog" @callBack="onAddManager" :selectionmode="'singlerow'" :period_pk="selectedPeriodPK"></employee-dialog>
        </div>
    </JqxSplitter>
</template>

<script>
import moment from 'moment';
import JqxSplitter from 'jqwidgets-scripts/jqwidgets-vue/vue_jqxsplitter.vue';
import EmployeeDialog from '@/components/part/10/50/1050170_leadership_handover.vue';
export default {
    layout: 'default',
    middleware: 'user',
    components:{
        JqxSplitter,
        'employee-dialog' :EmployeeDialog ,
    },

    data: () => ({
        header:[],
        header2:[],
        header3:[],
        lstType:[],

        isDisableSave: false,
        isDisableDelete: false,
        isDisableConfirm: false,
        isDisableCancel: false,
        isDisableConfirmGrid: false,
        isDisableCancelGrid: false,
        isDisableCancelGrid2: false,
        confirmAction: null,
        confirmActionGrid:null,
        isSelectAll: false,

        gridHeight: 0,
        selectedYear:null,
        selectedPeriod: null,
        selectedPeriodPK:null,
        selectedEmp: null,
        selectedHandoverMulti: null,
        addManagerFrom: 1,
        selectedNotePeriod: {
            PK: null,
            NAME: 'name',
            STATUS: 'status'
        },
        selectedType: '01',

        dsoGetPeriod: {
            type: 'grid',
            selpro: 'hr_sel_1050170_note_period',
        },

        dsoGetFactor: {
            type: 'grid',
            selpro: 'hr_sel_1050170_note_factor',
        },

        dsoGetEmployeeList:{
            type: 'grid',
            selpro: 'hr_sel_1050170_emp_list',
            updpro: 'hr_upd_1050170_emp_list',
            elname: [
                'PK', 'THR_EMP_PK', 'STATUS'
            ],
        },

        dsoHandoverEmpList:{
            type: 'grid',
            selpro: 'hr_sel_1050170_emp_list',
            updpro: 'hr_pro_1050170_handover',
            elname: [
                'PK', 'THR_NOTE_LEADERSHIP_PERIOD_PK', 'THR_EMP_PK', 'MANAGER_PK', 'HANDOVER_PK'
            ],
        },

        dsoGetPeriodInfo: {
            type: 'control',
            selpro: 'hr_sel_1050170_note_info',
            updpro: 'hr_upd_1050170_note_info',
            elname: [
                "_rowstatus", 'PK', 'THR_NOTE_LEADERSHIP_PERIOD_PK', 'THR_EMP_PK', 'MANAGER_PK', 'HANDOVER_PK', 'REMARK_MNG'
            ],
            requirecol: [
                'THR_NOTE_LEADERSHIP_PERIOD_PK', "THR_EMP_PK", 'MANAGER_PK', 'REMARK_MNG'
            ]
        },

        dsoGetPeriodInfoDetail: {
            type: 'grid',
            selpro: 'hr_sel_1050170_note_info_d',
            updpro: 'hr_upd_1050170_note_info_d',
            elname: [
                "_rowstatus", 'PK', 'THR_NOTE_LEADERSHIP_PERIOD_PK', 'THR_NOTE_LEADERSHIP_EMP_PK', 'THR_EMP_PK', 'THR_NOTE_FACTOR_PK', 'DESCRIPTION', 'MANAGER_FEEDBACK', 'SEQ'
            ],
            requirecol: [
                'THR_NOTE_LEADERSHIP_PERIOD_PK', 'THR_NOTE_LEADERSHIP_EMP_PK', "THR_EMP_PK", 'THR_NOTE_FACTOR_PK',  'MANAGER_FEEDBACK'
            ]
        },

        dsoConfirm: {
            type: "process",
            updpro: 'hr_pro_1050170_confirm',
        },

        dsoReviseInfo:{
            type: 'control',
            selpro: 'hr_sel_1050170_note_info',
            updpro: 'hr_rev_1050170_note_info',
            elname: [
               'PK', 'REMARK_MNG'
            ],
        },

        dsoReviseInfoDetail: {
            type: 'grid',
            selpro: 'hr_sel_1050170_note_info_d',
            updpro: 'hr_rev_1050170_note_info_d',
            elname: [
                "_rowstatus", 'PK', "THR_NOTE_LEADERSHIP_EMP_PK", "THR_NOTE_FACTOR_PK", "DESCRIPTION", 'MANAGER_FEEDBACK', "SEQ"
            ],
            requirecol: [
                'MANAGER_FEEDBACK'
            ]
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

                if(value == '02') {
                    this.isDisableConfirmGrid = true;
                    this.isDisableCancelGrid = true;
                    this.isDisableCancelGrid2 = true;
                } else {
                    this.isDisableConfirmGrid = false;
                    this.isDisableCancelGrid = false;
                    this.isDisableCancelGrid2 = false;
                }

                setTimeout(() => {
                    this.onGetEmployeeList();
                }, 100);
            }
        }, 
        isSelectAll:function(value) {
            let control = this.$refs.idGrid2.getControl();
            console.log(control);
            if(value) {
                control.selectallrows();
            } else {
                control.clearselection();
            }
        }
    },

    computed: {
        user: function () {
            return this.$store.getters["auth/user"];
        } ,
        textareaHeght : function(){ 
            return this.gridHeight - 35*3;
        }, 
        infoHeight: function(){ 
            return this.gridHeight + 50;
        },
        gridHeight2: function() {
            return this.gridHeight*2 - 50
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

            this.lstType = [
                { CODE: '01', NAME: this.$t('registered') },
                { CODE: '02', NAME: this.$t('not_registered') },
                { CODE: '03', NAME: this.$t('hand_over') },
            ];

            this.header = [
                { title: ("seq" )     , field:"SEQ"        , editable: false  , type: "", width:'8%' , alignment:"center", fixed:true},
                { title: ("title" )     , field:"NAME"        , editable: false  , type: "", width:'20%', fixed:true},
                { title: ("org_nm" )     , field:"ORG_NM"        , editable: false  , type: "", width:'20%', fixed:true},
                { title: ("total_emp" )     , field:"TOTAL_EMP"        , editable: false  , type: "number", width:'15%'},

                { title: ("registered" )     , field:"REGISTERED"        , editable: false  , type: "number", width:'15%'},
                { title: ("manager_confirm" )     , field:"MANAGER_CONFIRM"        , editable: false  , type: "number", width:'15%'},

                { title: ("." )     , field:"PK" , editable: false  , type: "", visible:false},
            ];

            this.header2 = [
               { title: ("seq" )     , field:"INDEX"        , editable: false  , type: "", width:'50' , alignment:"center", fixed:true},
               { title: ("organization" )     , field:"ORG_NM"        , editable: false  , type: "", width:'150', fixed:true},
               { title: ("emp_id" )     , field:"EMP_ID"        , editable: false  , type: "", width:100, fixed:true},
               { title: ("full_name" )     , field:"FULL_NAME"        , editable: false  , type: "", width:150, fixed:true},
               { title: ("take_over" )     , field:"HANDOVER_NM"        , editable: false  , type: "", width:150},
               { title: ("remark_mng" )     , field:"REMARK_MNG"        , editable: false  , type: "", width:'20%'},
               { title: ("status" )     , field:"STATUS_NM"        , editable: false  , type: "", width:'10%'},

               { title: ("." )     , field:"PK" , editable: false  , type: "", visible:false},
               { title: ("." )     , field:"STATUS" , editable: false  , type: "", visible:false},
               { title: ("." )     , field:"MANAGER_PK" , editable: false  , type: "", visible:false},
               { title: ("." )     , field:"HANDOVER_PK" , editable: false  , type: "", visible:false},
            ];

            this.createHeaderFactor() ;
        },

        async createHeaderFactor() {
            if(this.selectedNotePeriod.THR_NOTE_LEADERSHIP_PERIOD_PK) {
                await this.onGetFactorList();
            }

            this.header3 = [
               { title: ("seq" )     , field:"SEQ"        , editable: true  , type: "", width:'10%' , fixed:true, alignment:"center"},
               { title: ("factor"), field: "THR_NOTE_FACTOR_PK", editable: true, type: "list", datasource: { KEY: 'PK', VALUE: 'NAME', data: this.lstNoteFactor } , width:'20%', fixed:true},

               { title: ("mandatory_yn" )     , field:"MANDATORY_YN" , editable: false , width:'10%' , type: "boolean"},
               { title: ("description" )     , field:"DESCRIPTION" , editable: true  , type: "", width:'30%', visible: false},
               { title: ("feedback" )     , field:"MANAGER_FEEDBACK" , editable: true  , type: "", width:'30%', cellclassname: this.cellClassName},

               { title: ("." )     , field:"PK" , editable: false  , type: "", visible:false},
               { title: ("." )     , field:"THR_NOTE_LEADERSHIP_PERIOD_PK" , editable: false  , type: "", visible:false},
               { title: ("." )     , field:"THR_NOTE_LEADERSHIP_EMP_PK" , editable: false  , type: "", visible:false},
               { title: ("." )     , field:"THR_EMP_PK" , editable: false  , type: "", visible:false},
            ];
        },

        cellClassName(row, columnfield, value, rowdata) {
            return 'leadership1050170';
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
            this.dsoGetEmployeeList.para = [this.selectedPeriod.PK, this.user.THR_ABEMP_PK, this.selectedPeriod.TCO_ORG_PK, this.selectedType];
            this.$refs.idGrid2.onSearch(this.dsoGetEmployeeList);
        },

        cellDblClickEmp(data){
            this.selectedEmp = {...data.data};
            this.onGetPeriodInfo(this.selectedEmp);
        },

        cellChanged3(args, rowData) {
            let column = args.datafield;
            let rowIdx = args.rowindex;

            if(column == "THR_NOTE_FACTOR_PK" ) {
                let _factor = this.lstNoteFactor.find(q => q.PK == rowData.THR_NOTE_FACTOR_PK);
                try {
                    this.$refs.idGrid3.onSet("MANDATORY_YN", _factor.MANDATORY_YN, true, rowIdx);
                } catch{}
                
            }
        },

        async onGetPeriodInfo(data) {
            this.dsoGetPeriodInfo.para = [ data.THR_NOTE_LEADERSHIP_PERIOD_PK, data.THR_EMP_PK, this.user.THR_ABEMP_PK  ];
            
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
            this.dsoGetPeriodInfoDetail.para = [ this.selectedNotePeriod.THR_NOTE_LEADERSHIP_PERIOD_PK, this.selectedNotePeriod.THR_EMP_PK ];
            this.$refs.idGrid3.onSearch(this.dsoGetPeriodInfoDetail);
        },

        getManager(){
            this.selectedPeriodPK = this.selectedNotePeriod.THR_NOTE_LEADERSHIP_PERIOD_PK;
            this.$refs.employeeDialog.dialogIsShow = true;
            this.addManagerFrom = 2;
        },

        getManagerEmpList(){
            if(this.selectedPeriod == null) {
                this.showNotification("warning", this.$t("please_select_period"), '');
                return;
            }

            this.selectedPeriodPK = this.selectedPeriod.PK
            this.$refs.employeeDialog.dialogIsShow = true;
            this.addManagerFrom = 1;
        },

        onAddManager(data) {
            if(data) {

                if(this.addManagerFrom == 1) {
                    

                    if(data.THR_EMP_PK == null) {
                        this.selectedHandoverMulti = null ;
                        this.selectedHandoverMultiPK =  null;
                    } else {
                        this.selectedHandoverMulti = `${data["EMP_ID"]} - ${data["FULL_NAME"]}`;
                        this.selectedHandoverMultiPK =  data.THR_EMP_PK;
                    }

                } else {
                    if(data.THR_EMP_PK == null) {
                        this.selectedNotePeriod.HANDOVER_PK = null;
                        this.selectedNotePeriod.HANDOVER_NM  = null;
                        this.selectedNotePeriod.HANDOVER_POS = null;
                    } else {
                        this.selectedNotePeriod.HANDOVER_PK = data.THR_EMP_PK;
                        this.selectedNotePeriod.HANDOVER_NM  = `${data["EMP_ID"]} - ${data["FULL_NAME"]}`;
                        this.selectedNotePeriod.HANDOVER_POS = data.POS_TYPE;
                    }

                    this.selectedNotePeriod.CHANGE_HANDOVER = 'Y';
                }
            }
        },

        async onSave() {
           
            // if(this.$refs.idGrid3.getData().length <= 0 && this.selectedNotePeriod.HANDOVER_PK == null && this.selectedNotePeriod._rowstatus != 'd' ) {
            //     this.showNotification("warning", this.$t("please_input_factor"), '');
            //     return ;
            // }

            if(!this.isValid()) return;

            if(this.selectedNotePeriod._rowstatus !=='i' && this.selectedNotePeriod._rowstatus !=='d'){
                this.selectedNotePeriod._rowstatus = 'u';
            }
            this.dsoGetPeriodInfo.para1 = [ this.selectedNotePeriod.THR_NOTE_LEADERSHIP_PERIOD_PK, this.selectedNotePeriod.THR_EMP_PK,  this.user.THR_ABEMP_PK   ];
            this.dsoGetPeriodInfo.data = {...this.selectedNotePeriod};

            const result = await this._dsoCall(this.dsoGetPeriodInfo, 'update', true);
            if(result) {
                this.selectedNotePeriod = {...result};
                this.selectedNotePeriod.CHANGE_HANDOVER = 'N';

                // handover thi ko sua gi nua
                //if(this.selectedNotePeriod.HANDOVER_PK == null) {
                    await this.onSaveFactor();
                //}

                this.onCheckButton();
            } 
        },

        async onDelete(){
            this.selectedNotePeriod._rowstatus ='d';
            await this.onSave();
            await this.onGetPeriodDetail();
        },

        async onAddFactor(){
            if(this.selectedNotePeriod.THR_NOTE_LEADERSHIP_PERIOD_PK) {
                let data = {
                    SEQ: this.$refs.idGrid3.getData().length + 1 
                };
                this.$refs.idGrid3.onAdd(data, true);
            } else {
                this.showNotification("warning", this.$t("please_select_note_period"), '');
            }
        },

        async onSaveFactor() {
            if(this.selectedNotePeriod.PK) {
                this.$refs.idGrid3.onSetAll("THR_NOTE_LEADERSHIP_PERIOD_PK", this.selectedNotePeriod.THR_NOTE_LEADERSHIP_PERIOD_PK, false);
                this.$refs.idGrid3.onSetAll("THR_NOTE_LEADERSHIP_EMP_PK", this.selectedNotePeriod.THR_NOTE_LEADERSHIP_EMP_PK, false);
                this.$refs.idGrid3.onSetAll("THR_EMP_PK", this.selectedNotePeriod.THR_EMP_PK, false);

                this.dsoGetPeriodInfoDetail.para = [ this.selectedNotePeriod.THR_NOTE_LEADERSHIP_PERIOD_PK, this.selectedNotePeriod.THR_EMP_PK ];
                this.$refs.idGrid3.onSave(this.dsoGetPeriodInfoDetail, false);
            }
        },

        onDeleteFactor(){
            this.$refs.idGrid3.onSetMarkedDelete(true);
        },

        onUnDeleteFactor(){
            this.$refs.idGrid3.onSetMarkedDelete(false);
        },

        async onHandoverConfirm(){
            // if(this.selectedHandoverMultiPK == null) {
            //     this.showNotification("warning", this.$t("please_selected_handover"), '');
            //     return;
            // }

            let title = this.$t("do_you_want_to_handover_selected_employee_to") + " "+ this.selectedHandoverMulti;

            await this.onProcessConfirm('', this.onHandoverMulti, title);
        },

        async onHandoverMulti(){
            this.$refs.idGrid2.onSet("HANDOVER_PK", this.selectedHandoverMultiPK);
            this.$refs.idGrid2.onSet("HANDOVER_NM", this.selectedHandoverMulti);

            this.dsoHandoverEmpList.para = [this.selectedPeriod.PK, this.user.THR_ABEMP_PK, this.user.TCO_ORG_PK, this.selectedType];
            this.$refs.idGrid2.onSave(this.dsoHandoverEmpList);
        },

        async onConfirm(){
            // let details =this.$refs.idGrid3.getData().filter(q => q["_rowstatus"] != 'd');
            // if(details.length <= 0 && this.selectedNotePeriod._rowstatus != 'd' ) {
            //     this.showNotification("warning", this.$t("please_input_factor"), '');
            //     return ;
            // }

            if(this.selectedNotePeriod.CHANGE_HANDOVER == "Y") {
                this.showNotification("warning", this.$t("hand_over_has_changed_please_save_data_before_confirm"), '');
                return;
            }

            if( this.confirmAction == 'CONFIRM' && this.isRevise() ) {
                this.onProcessConfirm("REVISE", this.onReviseFeedback, this.$t('do_you_want_to_revise_and_confirm_data'));
                return;
            }

            await this.onConfirm2();
        },

        async onReviseFeedback(){
            if(this.selectedNotePeriod._rowstatus !=='i' && this.selectedNotePeriod._rowstatus !=='d'){
                this.selectedNotePeriod._rowstatus = 'u';
            }
            this.dsoReviseInfo.para1 = [ this.selectedNotePeriod.THR_NOTE_LEADERSHIP_PERIOD_PK, this.selectedNotePeriod.THR_EMP_PK,  this.user.THR_ABEMP_PK   ];
            this.dsoReviseInfo.data = {...this.selectedNotePeriod};

            const result = await this._dsoCall(this.dsoReviseInfo, 'update', true);
            if(result) {
                this.selectedNotePeriod = {...result};
                this.selectedNotePeriod.CHANGE_HANDOVER = 'N';

                await this.onReviseFactor();

                await this.onConfirm2();
            } 
        },

        async onReviseFactor(){
            this.$refs.idGrid3.onSetAll("REVISE_YN", "Y", true);
            this.$refs.idGrid3.onSetAll("THR_NOTE_LEADERSHIP_PERIOD_PK", this.selectedNotePeriod.THR_NOTE_LEADERSHIP_PERIOD_PK, false);
            this.$refs.idGrid3.onSetAll("THR_NOTE_LEADERSHIP_EMP_PK", this.selectedNotePeriod.THR_NOTE_LEADERSHIP_EMP_PK, false);
            this.$refs.idGrid3.onSetAll("THR_EMP_PK", this.selectedNotePeriod.THR_EMP_PK, false);

            this.dsoReviseInfoDetail.para = [ this.selectedNotePeriod.THR_NOTE_LEADERSHIP_PERIOD_PK, this.selectedNotePeriod.THR_EMP_PK ];
            await this.$refs.idGrid3.onSave(this.dsoReviseInfoDetail, false);
        },

        async onConfirm2(){
            this.dsoConfirm.para = [ this.selectedNotePeriod.THR_NOTE_LEADERSHIP_EMP_PK,  this.confirmAction];

            const result = await this._dsoCall(this.dsoConfirm, 'process', true);
            if(result) {
                await this.onGetPeriodInfo(this.selectedNotePeriod);
                await this.onCheckButton();
            } 
        },

        isRevise(){
            if(this.selectedNotePeriod.HANDOVER_PK == null) return false;


            let manager_remark = JSON.stringify(this.selectedNotePeriod.REMARK_MNG);
            let handover_remark = JSON.stringify(this.selectedNotePeriod.REMARK_HANDOVER);

            //leadership có chỉnh lại
            if(manager_remark != handover_remark) return true;

            let factors = this.$refs.idGrid3.getData();
            let delFactors = factors.filter( q => q._rowstatus == 'd');
            let insFactors = factors.filter( q => q._rowstatus == 'i');

            if(delFactors.length > 0 || insFactors.length > 0) return true;

            for(let f of factors) {
                manager_remark = f.MANAGER_FEEDBACK;
                handover_remark = f.HANDOVER_FEEDBACK;

                //leadership có chỉnh lại
                if(manager_remark != handover_remark) return true;
            }
            return false;
        },

        async onConfirmGridEmp(){
            this.$refs.idGrid2.onSet("STATUS", this.confirmActionGrid);

            this.dsoGetEmployeeList.para = [this.selectedPeriod.PK, this.user.THR_ABEMP_PK, this.user.TCO_ORG_PK, this.selectedType];
            this.$refs.idGrid2.onSave(this.dsoGetEmployeeList);

        },

        isValid() {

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
            //check hr code HR0308
            if(this.selectedNotePeriod) {
                switch(this.selectedNotePeriod.STATUS) {
                    case '00': { //save
                        this.isDisableSave = false;
                        this.isDisableDelete = false;
                        this.isDisableConfirm = false;
                        this.isDisableCancel = true;
                        break;
                    }
                    case '05':
                    case '10':
                    case '20': {//take over confirmed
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
.leadership1050170 {
    background-color: #FFF9C4 !important
};
</style>