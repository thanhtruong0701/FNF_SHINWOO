<template>
  <v-container fluid class="px-0 pt-0" v-resize="onResize">
      <BaseTabs ref="tabs" @changed="onChangedTabs">

        <BaseTab  :name="$t('detail')">
            <v-row align="center" class="px-2">
                <hr-basic-filter 
                    :buttons="button1"
                    @onsearch="onSearch" @onsave="onSave" @ondelete="onDelete" 
                    :isProcess="isProcessing"
                ></hr-basic-filter>
            </v-row>

            <v-row class="px-4 py-1">

                 <v-col cols="12" lg="3" class="px-1 py-1" v-show="false">
                   
                     <BaseSelect  :outlined="true" item-value="CODE" item-text="NAME" :label="$t('times')" :lstData="insTimeList" v-model="selectedInsTime" > </BaseSelect>      
                </v-col>

                <v-col cols="12" lg="3" class="px-1 py-1">
                    <BaseDatePicker v-model="selectedMonth" month outlined default :label="$t('month')"></BaseDatePicker>
                </v-col>

                <v-col cols="12" lg="3" class="px-1 py-1">
                     <BaseDatePicker v-model="selectedFromDate" outlined start :label="$t('from')" readonly></BaseDatePicker>
                </v-col>
                <v-col cols="12" lg="3" class="px-1 py-1">
                    <BaseDatePicker v-model="selectedToDate" outlined end :label="$t('to')" readonly></BaseDatePicker>
                </v-col>

                <!-- <v-col cols="12" lg="3" class="px-0 py-1">
                    <v-row no-gutters>
                        <v-col cols="12" lg="6" class="px-1">
                            <BaseDatePicker v-model="selectedFromDate" outlined start :label="$t('from')" readonly></BaseDatePicker>
                        </v-col>
                        <v-col cols="12" lg="6" class="px-1">
                            <BaseDatePicker v-model="selectedToDate" outlined end :label="$t('to')" readonly></BaseDatePicker>
                        </v-col>
                    </v-row>
                </v-col> -->

               

                <v-col cols="12" lg="3" class="px-1 py-1">
                    
                </v-col>

            </v-row>

            <v-row align="center">
                

                <BaseGridView :headertype="1" ref='idGrid'
                        :editable="true" :fixselectionmode="'singlecell'"
                        :height="limitHeight"
                        :header="header1"
                        ></BaseGridView>    
            </v-row>
        
        </BaseTab>

        <BaseTab  :name="$t('summary')">
            <v-row align="center" class="px-2">
                <hr-basic-filter  :buttons="button2"
                    @onsearch="onSearch2" @onsave="onSave2" @ondelete="onDelete2"  @onadd="onAdd2"
                    :isProcess="isProcessing"
                ></hr-basic-filter>
                
            </v-row>

            <v-row class="px-4 py-1">

                 <v-col cols="12" lg="6" class="px-0 py-1">
                    <v-row no-gutters>
                        <v-col cols="12" lg="6" class="px-1">
                            <BaseDatePicker v-model="selectedFromMonth2" outlined :label="$t('from')" month default></BaseDatePicker>
                        </v-col>
                        <v-col cols="12" lg="6" class="px-1">
                            <BaseDatePicker v-model="selectedToMonth2" outlined :label="$t('to')" month  default></BaseDatePicker>
                        </v-col>
                    </v-row>
                </v-col>

                <!-- <v-col cols="12" lg="6" class="px-1 py-1">
                    <hr-import :label="$t('import_ins_sum')" 
                            :tempfile="'report/10/30/standard/tmp_1030030_import_adjust.xlsx'"
                            :proc="'HR_IMP_1030030_ADJUST_SALARY'"
                            :start_row="3"
                            :add_param="imp_add_param"
                            :validate="imp_validate"
                ></hr-import>
                </v-col> -->

               

                <v-col cols="12" lg="3" class="px-1 py-1">
                    
                </v-col>

            </v-row>

            <v-row align="center">
                

                 <BaseGridView :headertype="1" ref='idGrid2'
                        :editable="true" :fixselectionmode="'singlecell'"
                        :height="limitHeight"
                        :header="header2"
                        ></BaseGridView>  


            </v-row>


        </BaseTab>

    </BaseTabs>
  </v-container>  
</template> 






<script>
import Swal from 'sweetalert2/dist/sweetalert2.js'
import 'sweetalert2/src/sweetalert2.scss'


import HRBasicFilter from '@/components/part/10/controls/hr_basic_filter.vue';
import HRImport from '@/components/part/10/controls/hr_import.vue';
import moment from "moment";

  export default {
    layout: 'default',
    middleware: 'user',

    components: { 

        'hr-basic-filter' :HRBasicFilter ,
        'hr-import' :HRImport ,
    },

    data: () => ({
        selectedCompany: null,
        actionProcess:"",

        header1:[],
        header2:[],
        lstOrg:[],
        lstPosType:[],
        insTimeList:[],

        selectedMonth:null,
        selectedFromDate: null,
        selectedToDate: null,
        selectedInsTime: '01',
        selectedFromMonth2:null,
        selectedToMonth2:null,

        button1:["search", 'save', 'delete'],
         button2:["search"],
        //import
        imp_validate: "",
        imp_add_param: []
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
    },

    watch:{
        selectedInsTime : function(value) {
            this.getInsPeriod();
        },
        selectedMonth : function(value) {
            this.getInsPeriod();
        },
    },

    methods: {
        async prepareCommonData(){
            this.lstOrg = await this._getOrgByUser(this.user.PK);

            let parentCodes = [
                "HR0010", "HR0008", "HR0042"
            ] ;
            let listCommonCode = await this._getCommonCode2( parentCodes,  this.user.TCO_COMPANY_PK  );
            this.lstPosType = listCommonCode[1];
            this.insTimeList = listCommonCode[2];
        },

        async createHeader() {
            await this.prepareCommonData();
            this.header1 = [
                { title: this.$t("tco_org_pk" )     , field:"TCO_ORG_PK"       , editable: false  , type: "list", datasource: { KEY: 'PK', VALUE:'TEXT', data: this.lstOrg} , width: 150},
                { title: this.$t("emp_id" )         , field:"EMP_ID"           , editable: false  , type: "" , width: 150},
                { title: this.$t("full_name")       , field:"FULL_NAME"        , editable: false  , type: "" , width: 150},
                { title: this.$t("pos_type")        , field:"POS_TYPE"         , editable: false  , type: "list", datasource: { KEY: 'CODE', VALUE:'NAME', data: this.lstPosType} , width: 150},
                { title: this.$t("ins_salary")      , field:"INS_SALARY"       , editable: true  , type: "", format:"###,###,###.##" , width: 150},

                { title: this.$t("social")          , field:"SOCIAL_AMT"       , editable: false  , type: "", format:"###,###,###.##", group1: this.$t("payment_employee") , width: 150},
                { title: this.$t("health")          , field:"HEALTH_AMT"       , editable: false  , type: "", format:"###,###,###.##", group1: this.$t("payment_employee") , width: 150},
                { title: this.$t("unemployee")      , field:"UNEMP_AMT"        , editable: false  , type: "", format:"###,###,###.##", group1: this.$t("payment_employee") , width: 150 },

                { title: this.$t("social")          , field:"SOCIAL_AMT_COM"    , editable: false  , type: "", format:"###,###,###.##", group1: this.$t("payment_employeer") , width: 150 },
                { title: this.$t("health")          , field:"HEALTH_AMT_COM"    , editable: false  , type: "", format:"###,###,###.##", group1: this.$t("payment_employeer") , width: 150 },
                { title: this.$t("unemployee")      , field:"UNEMP_AMT_COM"     , editable: false  , type: "", format:"###,###,###.##", group1: this.$t("payment_employeer") , width: 150},


                { title: this.$t("total_payment")   , field:"TOTAL_PAYMENT"       , editable: false  , type: "", format:"###,###,###.##", width: 150},
            ];
           
           this.createHeaderSum();
        },

        createHeaderSum(){
            this.header2 = [
                { title: this.$t("tco_org_pk" )     , field:"TCO_ORG_PK"       , editable: false  , type: "list", datasource: { KEY: 'PK', VALUE:'TEXT', data: this.lstOrg} , width: 250},
                { title: this.$t("emp_id" )         , field:"EMP_ID"           , editable: false  , type: "" , width: 150},
                { title: this.$t("full_name")       , field:"FULL_NAME"        , editable: false  , type: "", width: 250 },
                //{ title: this.$t("pos_type")        , field:"POS_TYPE"         , editable: false  , type: "list", datasource: { KEY: 'CODE', VALUE:'NAME', data: this.lstPosType}},
            ];


            let dateStart = moment(this.selectedFromMonth2+"01",'YYYYMMDD');
            let dateEnd = moment(this.selectedToMonth2+"01",'YYYYMMDD');
            let timeValues = [];
            let numb = 0;
            while (dateEnd > dateStart || dateStart.format('M') === dateEnd.format('M')) {
                timeValues.push(dateStart.format(this.curLang.MONTH_FORMAT));
                

                this.header2.push({ title: this.$t("basic")          , field:"BASIC_AMT_"+(++numb)       , editable: false  , type: "", format:"###,###,###.##", group1: dateStart.format(this.curLang.MONTH_FORMAT), width: 200 },);
                this.header2.push({ title: this.$t("social")          , field:"SOCIAL_AMT_"+(numb)     , editable: false  , type: "", format:"###,###,###.##", group1: dateStart.format(this.curLang.MONTH_FORMAT),width: 200 },);
                this.header2.push({ title: this.$t("health")          , field:"HEALTH_AMT_"+(numb)     , editable: false  , type: "", format:"###,###,###.##", group1: dateStart.format(this.curLang.MONTH_FORMAT),width: 200 },);
                this.header2.push({ title: this.$t("unemployee")          , field:"UNEMP_AMT_"+(numb)  , editable: false  , type: "", format:"###,###,###.##", group1: dateStart.format(this.curLang.MONTH_FORMAT),width: 200 },);


                dateStart.add(1,'month');
            }

            console.log(this.header2);

        },

      
        async getInsPeriod() {
            const dso = {
                type: 'process',
                selpro: 'hr_pro_1040010_ins_from_to',
                para: [this.selectedCompany, 'INSURANCE PERIOD' , this.selectedInsTime, this.selectedMonth, "ALL"]
            }
            const result = await this._dsoCall(dso, 'select', false)
            if (result) {
                let data = result[0];

                this.selectedFromDate = data["FROM_DT"];
                this.selectedToDate = data["TO_DT"];
            } 
        },

        onChangedTabs(){
            
        },
        

        async onProcessConfirm(action){
            this.actionProcess = action;

            let promise = Swal.fire({
                icon: 'question',
                title: this.$t('do_you_want_to'+'_'+action.toLowerCase()) ,
                showCancelButton: true,
                confirmButtonText: this.$t("yes"),
                cancelButtonText: this.$t("no")
            }).then((result) => {
                if (result.isConfirmed) {
                    this.onProcess();
                } 
            });

            await promise;
            //this.actionDialog = true;
        },


        onProcess(){
            switch(this.actionProcess) { // TAB INS
                case "SAVE_DATA":{
                    this.onSave();
                    break;
                }
                case "DELETE_DATA":{
                    this.onDelete();
                    break;
                }
            }
        },

        async onSearch(p_search){
            let pa = p_search;
            pa.push(this.selectedInsTime);
            pa.push(this.selectedMonth);
            const dso = {
                type: 'grid',
                selpro: 'hr_sel_1040080_ins_detail',
                para: pa
            }

            this.$refs.idGrid.onSearch(dso);
        },
        
        async onSave(p_search){
            let pa = p_search;
            pa.push(this.selectedInsTime);
            pa.push(this.selectedMonth);

            const dso = {
                type: 'grid',
                selpro: 'hr_sel_1040080_ins_detail',
                updpro: 'hr_upd_1040080_ins_detail',
                para: pa,
                elname:[
                    "_rowstatus", "PK", "INS_SALARY"
                ],
            };

            this.$refs.idGrid.onSave(dso, true);
        },

        async onDelete(){
            let pa = p_search;
            pa.push(this.selectedInsTime);
            pa.push(this.selectedMonth);

            const dso = {
                type: 'grid',
                selpro: 'hr_sel_1040080_ins_detail',
                updpro: 'hr_upd_1040080_ins_detail',
                para: pa,
                elname:[
                    "_rowstatus", "PK", "INS_SALARY"
                ],
            };

            this.$refs.idGrid.onDelete(dso, true);
        },





        async onSearch2(p_search){
            this.createHeaderSum();

            let pa = p_search;
            pa.push(this.selectedFromMonth2);
            pa.push(this.selectedToMonth2);
            const dso = {
                type: 'grid',
                selpro: 'hr_sel_1040080_ins_sum',
                para: pa
            }

            this.$refs.idGrid2.onSearch(dso);
        },
        
        async onSave2(){

        },

        async onDelete2(){

        },

        async onAdd2(){

        },

    } 


  }
</script>
