<template>
  <v-container fluid class="px-0 pt-0" v-resize="onResize">

    <v-row align="center" class="px-2">
        <hr-basic-filter ref="filter1"
            @onsearch="onSearch" @onsave="onSave" @ondelete="onDelete" :buttons="buttons"
            :isProcess="isProcessing"
        ></hr-basic-filter>
    </v-row>

    <v-row class="px-4 py-1" justify="center" align="center">
      <v-col cols="12" lg="3" class="py-1 px-0">
          <v-row no-gutters >
              <v-col cols="12" lg="6" class="px-1 ">
                  <BaseDatePicker v-model="selectedMonth" month outlined default :label="$t('month')"></BaseDatePicker>
              </v-col>
              <v-col cols="12" lg="6" class="px-1 ">
                  <v-select dense hide-details outlined
                        item-value="CODE" item-text="NAME" :label="$t('times')"
                        :items="insTimeList" v-model="selectedInsTime"
                        class="white"></v-select>
              </v-col>
          </v-row>
      </v-col>

      <v-col cols="12" lg="3" class="px-1 py-1">
          <v-select dense hide-details outlined 
            item-value="CODE" item-text="NAME" :label="$t('regulation_type')"
            :items="regTypeList" v-model="selectedRegType"
            class="white"></v-select>
      </v-col>

      <v-col cols="12" lg="3" class="px-1 py-1">
          <v-select dense hide-details outlined
            item-value="CODE" item-text="NAME" :label="$t('detail_reg_type')"
            :items="detailRegType" v-model="selectedDetailRegType"
            class="white"></v-select>
      </v-col>

      <v-col cols="12" lg="3" class="px-1 py-1" align="right" >
        <span style="color: red"> {{regStatus}}</span>
      </v-col>

    </v-row>

     <v-row class="px-4 py-0" justify="center" align="center">
      <v-col cols="12" lg="3" class="py-1 px-1">
         <v-select dense hide-details outlined
            item-value="CODE" item-text="NAME" :label="$t('payment_yn')"
            :items="paymentYN" v-model="selectedPaymentYN"
            class="white"></v-select>
      </v-col>

      <v-col cols="12" lg="3" class="px-0 py-1">
         <v-row no-gutters >
              <v-col cols="12" lg="6" class="px-1 ">
                  <BaseDatePicker v-model="selectedFromDate" outlined  :label="$t('from')"  class="px-0"></BaseDatePicker>
              </v-col>
              <v-col cols="12" lg="6" class="px-1 ">
                  <BaseDatePicker v-model="selectedToDate" outlined  :label="$t('to')"  class="px-0"></BaseDatePicker>
              </v-col>
          </v-row>
      </v-col>

      <v-col cols="12" lg="3" class="px-1 py-1">
         <v-select dense hide-details outlined
            item-value="CODE" item-text="NAME" :label="$t('set_data')"
            :items="setList" v-model="selectedSetColumn"
            class="white"></v-select>
      </v-col>

      <v-col cols="12" lg="3" class="px-0 py-1"  >
        <v-row no-gutters >


              <v-col cols="12" lg="10" class="px-1 " v-if="isSetText">
                <v-text-field clearable dense hide-details outlined  :label="$t('set_value')" v-model="setValue"></v-text-field>
              </v-col>

              <v-col cols="12" lg="10" class="px-1 " v-if="isSetList" >
                <v-select dense hide-details outlined
                  item-value="CODE" item-text="NAME" :label="$t('set_value')"
                  :items="setListValue" v-model="setValue"
                  class="white"></v-select>
              </v-col>

              <v-col cols="12" lg="10" class="px-1 "  v-if="isSetDate">
                <BaseDatePicker v-model="setValue" outlined  :label="$t('set_value')"   class="px-0"></BaseDatePicker>
              </v-col>

              <v-col cols="12" lg="2" class="px-1 ">
                <BaseButton btn_type="icon" icon_type="set" :btn_text="$t('set')" @onclick="onSet"/>
              </v-col>
          </v-row>
      </v-col>

    </v-row>

    <v-row>
        <hr-grid ref='idGrid'  :height="limitHeight" :header="header1" :editable="true" :multiselect="true"    ></hr-grid>
    </v-row>

  </v-container>  
</template> 






<script>
import Swal from 'sweetalert2/dist/sweetalert2.js'
import 'sweetalert2/src/sweetalert2.scss'

import HRBasicGrid from '@/components/part/10/controls/hr_grid.vue';
import HRBasicFilter from '@/components/part/10/controls/hr_basic_filter.vue';
import moment from "moment";

  export default {
    layout: 'default',
    middleware: 'user',

    components: { 
        'hr-grid' :HRBasicGrid ,
        'hr-basic-filter' :HRBasicFilter ,
    },

    data: () => ({
      buttons:["search", 'save', 'delete'],
       lstOrg:[],
       header1:[],
       insTimeList:[],
       insTimeListGrid:[],
       regTypeList:[],
       detailRegType:[],
       paymentYN:[],
       setList:[],
       buttonsActive:[],

       setListValue:[],


       selectedCompany:null,
       selectedInsTime:'ALL',
       selectedMonth: null,
       selectedRegType: 'ALL',
       selectedDetailRegType:'ALL',
       selectedPaymentYN:'ALL',
       selectedFromDate: null,
       selectedToDate: null,
       selectedSetColumn:"REMARK",
       setValue:null,

       regStatus: null,

       isSetText: true,
       isSetDate: false,
       isSetList: false
    }),

    computed:
    {
      user: function()
      {
          return this.$store.getters["auth/user"];
      },
      limitHeight() { return this.windowHeight - 300 },
     
    },

    created() {
      this.selectedCompany = this.user.TCO_COMPANY_PK;
      this.createHeader();
    },

    watch:{
      selectedMonth : function(value) {
          this.getRegPeriod();
      },
      selectedSetColumn : function(value) {
        this.setValue = null;

        switch(value) {
            case "CONDITION": 
            case "AVERAGE_SAL": 
            case "REMARK": {
              this.isSetText = true;
              this.isSetDate = false;
              this.isSetList = false;
              break;
            }
            case "PAYMENT_DT": {
              this.isSetText = false;
              this.isSetDate = true;
              this.isSetList = false;
              break;
            }
            case "PAYMENT_YN": {
              let list = [
                {CODE:'Y', NAME:this.$t('yes')},
                {CODE:'N', NAME:this.$t('no')}
              ];

              this.setListValue = list;
              this.setValue = 'Y';

              this.isSetText = false;
              this.isSetDate = false;
              this.isSetList = true;
              break;
            }
            case "TIMES": {
              this.setListValue = [...this.insTimeListGrid];
              this.setValue = this.setListValue[0]["CODE"];

              this.isSetText = false;
              this.isSetDate = false;
              this.isSetList = true;
              break;
            }
          }

      }
    },


    methods: {
        async prepareCommonData(){
            this.lstOrg = await this._getOrgByUser(this.user.PK);
            this.regStatus = this.$t("status");

            let parentCodes = [
                "HR0042", 'HR0054', "HR0055"
            ] ;
            let listCommonCode = await this._getCommonCode2( parentCodes,  this.user.TCO_COMPANY_PK  );

            this.insTimeList = listCommonCode[0];

            this.insTimeListGrid = [...this.insTimeList];
            this.insTimeList.push({CODE:'ALL', NAME:this.$t('select_all')});

            this.regTypeList = listCommonCode[1];
            this.regTypeList.push({CODE:'ALL', NAME:this.$t('select_all')});

            this.detailRegType = listCommonCode[2];
            this.detailRegType.push({CODE:'ALL', NAME:this.$t('select_all')});

            this.paymentYN = [];
            this.paymentYN.push({CODE:'Y', NAME:this.$t('yes')});
            this.paymentYN.push({CODE:'N', NAME:this.$t('no')});
            this.paymentYN.push({CODE:'ALL', NAME:this.$t('select_all')});

            this.setList = [
              {CODE:'AVERAGE_SAL', NAME:this.$t('average_sal')},
              {CODE:'CONDITION', NAME:this.$t('condition')},
              {CODE:'PAYMENT_YN', NAME:this.$t('payment_yn')},
              {CODE:'PAYMENT_DT', NAME:this.$t('payment_dt')},
              {CODE:'REMARK', NAME:this.$t('remark')},
              {CODE:'TIMES', NAME:this.$t('times')},
            ];
            
        },

        async createHeader() {
            await this.prepareCommonData();
            this.header1 = [
                { title: this.$t("tco_org_pk" )     , field:"TCO_ORG_PK"        , editable: false  , type: "list", datasource: { KEY: 'PK', VALUE:'TEXT', data: this.lstOrg}},
                { title: this.$t("emp_id" )         , field:"EMP_ID"            , editable: false  , type: ""},
                { title: this.$t("full_name")       , field:"FULL_NAME"         , editable: false  , type: ""},
                { title: this.$t("detail_ins_reg_type")   , field:"DETAIL_INS_REG_TYPE"      , editable: false  , type: ""},
                { title: this.$t("condition")             , field:"CONDITION"           , editable: true  , type: ""},
                { title: this.$t("average_salary")        , field:"AVERAGE_SALARY"      , editable: true  , type: "" , format:"###,###,###.##"},
                { title: this.$t("social_date")           , field:"SOCIAL_DATE"         , editable: false  , type: "month"},
                { title: this.$t("days")                  , field:"DAYS"                , editable: false  , type: "" , format:"###,###,###.##"},
                { title: this.$t("progressive")           , field:"PROGRESSIVE"         , editable: false  , type: "" , format:"###,###,###.##"},
                { title: this.$t("amount")                , field:"INS_AMT"              , editable: false  , type: "" , format:"###,###,###.##"},
                { title: this.$t("from_dt")               , field:"FROM_DT"           ,  type: "date", editable: false},
                { title: this.$t("to_dt")                 , field:"TO_DT"             ,  type: "date",  editable: false},
                { title: this.$t("remark")                , field:"REMARK"              , editable: true  , type: ""},
                { title: this.$t("payment")               , field:"PAYMENT"             , editable: true  , type: "boolean"},
                { title: this.$t("payment_dt")            , field:"PAYMENT_DT"          , editable: true  , type: "date"},
                { title: this.$t("byhand_yn")             , field:"BYHAND_YN"           , editable: false  , type: "boolean"},
                { title: this.$t("times")                 , field:"TIMES"               , editable: true  , type: "list", datasource: { KEY: 'CODE', VALUE:'NAME', data: this.insTimeListGrid}},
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

             // this.selectedFromDate = data["FROM_DT"];
             // this.selectedToDate = data["TO_DT"];
              this.showButtonReg(data["FLAG"]);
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
        },
       
        onSet() {
          switch(this.selectedSetColumn) {
            case "CONDITION": 
            case "AVERAGE_SAL":
            case "PAYMENT_YN": 
            case "PAYMENT_DT": 
            case "REMARK": 
            case "TIMES": {
              this.$refs.idGrid.onSet(this.selectedSetColumn, this.setValue);
              break;
            }
          }
        },

        async onSearch(p_search){
            let pa = p_search;
            pa.push(this.selectedMonth);
            pa.push(this.selectedInsTime);
            pa.push(this.selectedRegType);
            pa.push(this.selectedDetailRegType);
            pa.push(this.selectedPaymentYN);
            pa.push(this.selectedFromDate);
            pa.push(this.selectedToDate);

            const dso = {
                type: 'grid',
                selpro: 'hr_sel_1040060_management',
                para: pa
            }

            this.$refs.idGrid.onSearch(dso);
        },

        async onSave(p_search) {

            let pa = p_search;
            pa.push(this.selectedMonth);
            pa.push(this.selectedInsTime);
            pa.push(this.selectedRegType);
            pa.push(this.selectedDetailRegType);
            pa.push(this.selectedPaymentYN);
            pa.push(this.selectedFromDate);
            pa.push(this.selectedToDate);


            const dso = {
                type: 'grid',
                selpro: 'hr_sel_1040060_management',
                updpro: 'hr_upd_1040060_management',
                para: pa,
                elname:[
                    "_rowstatus", "SOCIAL_NO", "CONDITION", "AVERAGE_SALARY", "REMARK", "PK", "PAYMENT", "PAYMENT_DT", "INS_MONTH", "TIMES"
                ],
            }

            this.$refs.idGrid.onSave(dso);
        },

        async onDelete(p_search) {
            let pa = p_search;
            pa.push(this.selectedMonth);
            pa.push(this.selectedInsTime);
            pa.push(this.selectedRegType);
            pa.push(this.selectedDetailRegType);
            pa.push(this.selectedPaymentYN);
            pa.push(this.selectedFromDate);
            pa.push(this.selectedToDate);

            const dso = {
                type: 'grid',
                selpro: 'hr_sel_1040060_management',
                updpro: 'hr_upd_1040060_management',
                para: pa,
                elname:[
                    "_rowstatus", "SOCIAL_NO", "CONDITION", "AVERAGE_SALARY", "REMARK", "PK", "PAYMENT", "PAYMENT_DT", "INS_MONTH", "TIMES"
                ],
            }

            this.$refs.idGrid.onDelete(dso);
        },
        

    } 


  }
</script>
