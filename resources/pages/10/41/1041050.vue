<template>
  <v-container fluid class="px-0 pt-0" v-resize="onResize">
      <BaseTabs ref="tabs">
        <BaseTab  :name="$t('management')">

            <v-row align="center" class="px-2">
                <hr-basic-filter ref="filter1"
                    @onsearch="onSearch" @onsave="onSave" @ondelete="onDelete" @onadd="onOpenAbsence"
                    :isProcess="isProcessing"
                ></hr-basic-filter>
            </v-row>

            <v-row class="px-4 py-1" justify="center" align="center">

                <v-col cols="12" lg="3" class="px-1 py-1" >
                    
                    <BaseSelect :outlined="true" null   item-value="CODE" item-text="NAME" :label="$t('detail_reg_type')"   :lstData="detailRegType" v-model="selectedDetailRegType" ></BaseSelect>    
                </v-col>

                <v-col cols="12" lg="3" class="px-1 py-1">
                    <BaseDatePicker v-model="selectedMonth" month outlined default :label="$t('month')"></BaseDatePicker>
                </v-col>

                <v-col cols="12" lg="3" class="py-1 px-0">
                    <v-row no-gutters >
                        <v-col cols="12" lg="6" class="px-1 ">
                            <BaseDatePicker v-model="selectedFromDate" outlined start :label="$t('from')" readonly class="px-0"></BaseDatePicker>
                        </v-col>
                        <v-col cols="12" lg="6" class="px-1 ">
                            <BaseDatePicker v-model="selectedToDate" outlined end :label="$t('to')" readonly class="px-0"></BaseDatePicker>
                        </v-col>
                    </v-row>
                </v-col>
                
                <v-col cols="12" lg="3" class="px-1 py-1" align="right" >
                    <span style="color: red"> {{regStatus}}</span>
                </v-col>

            </v-row>


            <v-row>
                
                <BaseGridView :headertype="1" ref='idGridManagement'
                        :editable="true" :fixselectionmode="'singlecell'"
                        :height="limitHeight"
                        :header="header1"
                        ></BaseGridView>
            </v-row>


        </BaseTab>

        <BaseTab :name="$t('compare')">
            <v-row align="center" class="px-2">
                <hr-basic-filter ref="filter2"
                    @onsearch="onSearch2" :buttons="['search']"
                    :isProcess="isProcessing"
                ></hr-basic-filter>
            </v-row>

            <v-row class="px-4 py-1" justify="center" align="center">

                <v-col cols="12" lg="3" class="px-1 py-1" >
                    
                     <BaseSelect :outlined="true" null   item-value="CODE" item-text="NAME" :label="$t('detail_reg_type')"   :lstData="detailRegType" v-model="selectedDetailRegType2" ></BaseSelect>        
                </v-col>

                <v-col cols="12" lg="3" class="px-1 py-1"  >
                    
                    <BaseSelect :outlined="true" null   item-value="CODE" item-text="NAME" :label="$t('absence_type')"   :lstData="absenceList" v-model="selectedAbsence" ></BaseSelect>            
                </v-col>

                <v-col cols="12" lg="3" class="px-1 py-1" >
                    <BaseDatePicker v-model="selectedMonth2" month outlined default :label="$t('month')"></BaseDatePicker>
                </v-col>

                <v-col cols="12" lg="3" class="py-1 px-0">
                    <v-row no-gutters >
                        <v-col cols="12" lg="6" class="px-1 ">
                            <BaseDatePicker v-model="selectedFromDate2" outlined default :label="$t('from')"  class="px-0"></BaseDatePicker>
                        </v-col>
                        <v-col cols="12" lg="6" class="px-1 ">
                            <BaseDatePicker v-model="selectedToDate2" outlined default :label="$t('to')"  class="px-0"></BaseDatePicker>
                        </v-col>
                    </v-row>
                </v-col>
            </v-row>
            

            <v-row>
               
                <BaseGridView :headertype="1" ref='idGridCompare'
                        :editable="true" :fixselectionmode="'singlecell'"
                        :height="limitHeight"
                        :header="header2"
                        ></BaseGridView>
            </v-row>
        </BaseTab>
      </BaseTabs>

    <hr-1040050-1 ref="absenceDialog"  @callback="onCallbackAbsence" ></hr-1040050-1>
  </v-container>  
</template> 






<script>
import Swal from 'sweetalert2/dist/sweetalert2.js'
import 'sweetalert2/src/sweetalert2.scss'


import HRBasicFilter from '@/components/part/10/controls/hr_basic_filter.vue';
import AbsenceDialog from '@/components/part/10/40/1040050_regulation_management.vue';

import moment from "moment";

  export default {
    layout: 'default',
    middleware: 'user',

    components: { 
        
        'hr-basic-filter' :HRBasicFilter ,
        'hr-1040050-1' :AbsenceDialog
    },

    data: () => ({
       buttonsActive:[],
       lstOrg:[],
       detailRegType:[],
       detailRegTypeGrid:[],
       noteType:[],
       header1:[],
       header2:[],
       absenceList:[],
       
       selectedAbsence:'ALL',
       selectedMonth: null,
       selectedFromDate: null,
       selectedToDate: null,

       selectedMonth2: null,
       selectedFromDate2: null,
       selectedToDate2: null,

       selectedDetailRegType:'ALL',
       selectedDetailRegType2:'ALL',
       selectedNote:"ALL",
       

       regStatus: "status",
    }),

    computed:
    {
      user: function()
      {
          return this.$store.getters["auth/user"];
      },
      limitHeight() { return this.windowHeight - 320 },
     
    },

    created() {
      this.selectedCompany = this.user.TCO_COMPANY_PK;
      this.createHeader();
      this.getRegPeriod();
    },

    watch:{
        selectedMonth : function(value) {
            this.getRegPeriod();
        },
        selectedMonth2 : function(value) {
            this.getRegPeriod2();
        }
    },

    


    methods: {
        async prepareCommonData(){
            this.lstOrg = await this._getOrgByUser(this.user.PK);

            let parentCodes = [
                "HR0055", "HR0128", "HR0003"
            ] ;
            let listCommonCode = await this._getCommonCode2( parentCodes,  this.user.TCO_COMPANY_PK  );

            this.detailRegType = listCommonCode[0];
            this.noteType = listCommonCode[1];
            this.detailRegTypeGrid = [...this.detailRegType ];

            this.detailRegType.push({CODE:'ALL', NAME:this.$t('select_all')});

            this.absenceList = listCommonCode[2];
            this.absenceList.push({CODE:'ALL', NAME:this.$t('select_all')});
        },

        async createHeader() {
            await this.prepareCommonData();
            this.header1 = [
                { title: this.$t("tco_org_pk" )     , field:"TCO_ORG_PK"        , editable: false  , type: "list", datasource: { KEY: 'PK', VALUE:'TEXT', data: this.lstOrg},width: 150},
                { title: this.$t("emp_id" )         , field:"EMP_ID"            , editable: false  , type: "",width: 150},
                { title: this.$t("full_name")       , field:"FULL_NAME"         , editable: false  , type: "",width: 150},
                
                { title: this.$t("absence_dt")      ,  field: "ABSENCE_DT"      ,  type: "date",  editable: false,width: 150},
                { title: this.$t("detail_ins_reg_type")    , field:"DETAIL_INS_REG_TYPE"      , editable: true  , type: "list", datasource: { KEY: 'CODE', VALUE:'NAME', data: this.detailRegTypeGrid},width: 150},
                { title: this.$t("absence_time")    , field:"ABSENCE_TIME"      , editable: false  , type: "",width: 150},

                { title: this.$t("from_dt")         ,  field: "FROM_DT"         ,  type: "date", editable: false,width: 150},
                { title: this.$t("to_dt")           ,  field: "TO_DT"           ,  type: "date",  editable: false,width: 150},

                { title: this.$t("note_type")       , field:"NOTE_TYPE"         , editable: true  , type: "list", datasource: { KEY: 'CODE', VALUE:'NAME', data: this.noteType},width: 150},
                { title: this.$t("note")            , field:"NOTE"              , editable: true  , type: "",width: 150},

                { title: this.$t("calculate_flag")  , field:"CALCULATE_FLAG"    , editable: true  , type: "boolean",width: 150},
                { title: this.$t("voucher")         , field:"VOUCHER"           , editable: true  , type: "",width: 150},

                { title: this.$t("condition")       , field:"CONDITION"         , editable: true  , type: "",width: 150},
                { title: this.$t("condition_note")  , field:"CONDITION_NOTE"    , editable: true  , type: "",width: 150},

                { title: this.$t("times")           , field:"TIMES"             , editable: true  , type: "",width: 150},
                

            ];


            this.header2 = [
                { title: this.$t("tco_org_pk" )     , field:"TCO_ORG_PK"        , editable: false  , type: "list", datasource: { KEY: 'PK', VALUE:'TEXT', data: this.lstOrg},width: 150},
                { title: this.$t("emp_id" )         , field:"EMP_ID"            , editable: false  , type: "",width: 150},
                { title: this.$t("full_name")       , field:"FULL_NAME"         , editable: false  , type: "",width: 250},
                
                { title: this.$t("absence_dt")       , field:"ABSENCE_DT"         , editable: false  , type: "date",width: 150},
                { title: this.$t("detail_ins_reg_type")       , field:"DETAIL_INS_REG_TYPE"         , editable: false  , type: "",width: 250},
                { title: this.$t("time_in")         , field:"TIME_IN"           , editable: false  , type: "",width: 150},
                { title: this.$t("time_out")        , field:"TIME_OUT"          , editable: false  , type: "",width: 150},
                { title: this.$t("work_time")       , field:"WORK_TIME"         , editable: false  , type: "",width: 150},
                { title: this.$t("absence_type")    , field:"ABSENCE_TYPE"      , editable: false  , type: "",width: 250},
              
            ];
           
           
        },

        async getRegPeriod() {
            const dso = {
                type: 'process',
                selpro: 'hr_pro_1040010_reg_from_to',
                para: [this.selectedCompany, this.selectedMonth]
            }
            const result = await this._dsoCall(dso, 'select', false)
            if (result) {
                let data = result[0];

                this.selectedFromDate = data["FROM_DT"];
                this.selectedToDate = data["TO_DT"];
                this.showButtonReg(data["FLAG"]);
            } 
        },

        async getRegPeriod2() {
            const dso = {
                type: 'process',
                selpro: 'hr_pro_1040010_reg_from_to',
                para: [this.selectedCompany, this.selectedMonth2]
            }
            const result = await this._dsoCall(dso, 'select', false)
            if (result) {
                let data = result[0];

                this.selectedFromDate2 = data["FROM_DT"];
                this.selectedToDate2 = data["TO_DT"];
            } 
        },

        showButtonReg(flag){
            switch(flag) {
                case '2': {
                    this.regStatus = this.$t('period_closed');
                    this.buttonsActive=["search"];
                    break;
                }
                case '1': {
                    this.regStatus = this.$t('period_open');
                    this.buttonsActive=["search", "add","save","delete"];
                    break;
                }
                case '3': {
                    this.regStatus = this.$t('month_salary_have_not_created');
                    this.buttonsActive=["search"];
                    break;
                }
                default: {
                    this.regStatus = this.$t('period_not_register');
                    this.buttonsActive=["search"];
                    break;
                }

            }
            this.$refs.filter1.setActiveButtons(this.buttonsActive);
        },

        onOpenAbsence(){
            this.$refs.absenceDialog.dialogIsShow = true;
        },

        onCallbackAbsence(datas){

            if(datas) {
                datas.forEach( x =>{
                    let data = {
                        TCO_ORG_PK: x["TCO_ORG_PK"]
                        ,EMP_PK: x["EMP_PK"]
                        ,EMP_ID: x["EMP_ID"]
                        ,FULL_NAME: x["FULL_NAME"]
                        ,ABSENCE_DT: x["ABSENCE_DT"]
                        ,DETAIL_INS_REG_TYPE: x["DETAIL_INS_REG_TYPE"] ?  x["DETAIL_INS_REG_TYPE"]: (   this.selectedDetailRegType !=="ALL"  ?   this.selectedDetailRegType : null )
                        ,ABSENCE_TIME: x["ABSENCE_TIME"]
                        ,FROM_DT: x["FROM_DT"]
                        ,TO_DT: x["TO_DT"]
                        ,NOTE_TYPE: x["NOTE_TYPE"]
                        ,NOTE: x["NOTE"]
                        ,VOUCHER: x["VOUCHER"]
                        ,INS_MONTH: this.selectedMonth
                        ,FROM_DT: x["FROM_DT"]
                        ,TO_DT: x["TO_DT"]
                        ,INS_FROM_DT: this.selectedFromDate
                        ,INS_TO_DT: this.selectedToDate
                    };

                    this.$refs.idGridManagement.onAdd(data);
                });
            }
        },
        

        async onSearch(p_search){
           let pa = p_search;
            pa.push(this.selectedDetailRegType);
            pa.push(this.selectedMonth);

            const dso = {
                type: 'grid',
                selpro: 'hr_sel_1040050_management',
                para: pa
            }

            this.$refs.idGridManagement.onSearch(dso);
        },

        async onSave(p_search) {
            let pa = p_search;
            pa.push(this.selectedDetailRegType);
            pa.push(this.selectedMonth);

            const dso = {
                type: 'grid',
                selpro: 'hr_sel_1040050_management',
                updpro: 'hr_upd_1040050_management',
                para: pa,
                elname:[
                    "_rowstatus", "EMP_PK", "EMP_ID","FULL_NAME", "SOCIAL_NO", "ABSENCE_DT", "DETAIL_INS_REG_TYPE"
                    , "ABSENCE_TIME", "REMARK", "INS_MONTH", "FROM_DT", "TO_DT", "THR_ABSENCE_PK", "INS_FROM_DT", "INS_TO_DT"
                    , "PK", "ABSENCE_TYPE", "NOTE_TYPE", "NOTE", "CALCULATE_FLAG", "VOUCHER", "CONDITION", "TIMES", "CONDITION_NOTE", "PRIORITY_KIND"
                ],
            }

            this.$refs.idGridManagement.onSave(dso);

        },

        async onDelete(p_search) {
            let pa = p_search;
            pa.push(this.selectedDetailRegType);
            pa.push(this.selectedMonth);

            const dso = {
                type: 'grid',
                selpro: 'hr_sel_1040050_management',
                updpro: 'hr_upd_1040050_management',
                para: pa,
                elname:[
                    "_rowstatus", "EMP_PK", "EMP_ID","FULL_NAME", "SOCIAL_NO", "ABSENCE_DT", "DETAIL_INS_REG_TYPE"
                    , "ABSENCE_TIME", "REMARK", "INS_MONTH", "FROM_DT", "TO_DT", "THR_ABSENCE_PK", "INS_FROM_DT", "INS_TO_DT"
                    , "PK", "ABSENCE_TYPE", "NOTE_TYPE", "NOTE", "CALCULATE_FLAG", "VOUCHER", "CONDITION", "TIMES", "CONDITION_NOTE", "PRIORITY_KIND"
                ],
            }

            this.$refs.idGridManagement.onDelete(dso);

        },



        async onSearch2(p_search){
           let pa = p_search;
            pa.push(this.selectedDetailRegType);
            pa.push(this.selectedAbsence)
            pa.push(this.selectedMonth);
            pa.push(this.selectedFromDate2);
            pa.push(this.selectedToDate2);

            const dso = {
                type: 'grid',
                selpro: 'hr_sel_1040050_compare',
                para: pa
            }

            this.$refs.idGridCompare.onSearch(dso);
        },
        

    } 


  }
</script>
