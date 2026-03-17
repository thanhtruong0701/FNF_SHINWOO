<template>
    <v-container fluid class="px-0 pt-0"  v-resize="onResize">
        <v-row align="center" class="px-2">
            <hr-basic-filter ref="filter"
                @onsearch="onSearch" :buttons="['search', 'export']"
                @onReport2="onReport1"
                :menu_cd="'1211060'" :tab_id="''"
            ></hr-basic-filter>
        </v-row>

        <v-row class="px-4 py-1" justify="center" align="center">
            <v-col cols="12" lg="3" class="py-1 px-1">
                <BaseSelect :outlined="true"   item-value="PK" item-text="TEXT" :label="$t('work_group')" :lstData="lstWG" v-model="selectedWG" > </BaseSelect>
            </v-col>

            <v-col cols="12" lg="3" class="px-1 py-1">
                <BaseSelect :outlined="true"   item-value="PK" item-text="TEXT" :label="$t('work_shift')" :lstData="lstWS" v-model="selectedWS" > </BaseSelect>
            </v-col>

            <v-col cols="12" lg="3" class="px-0 py-1">
                <v-row no-gutters >
                    <v-col cols="12" lg="6" class="px-1 ">
                        <BaseDatePicker v-model="selectedFromDate" outlined  :label="$t('from')" default class="px-0"></BaseDatePicker>
                    </v-col>
                    <v-col cols="12" lg="6" class="px-1 ">
                        <BaseDatePicker v-model="selectedToDate" outlined  :label="$t('to')" default class="px-0"></BaseDatePicker>
                    </v-col>
                </v-row>
            </v-col>

            <v-col cols="12" lg="3" class="px-1 py-1" align="right" >
                <BaseSelect :outlined="true"   item-value="CODE" item-text="NAME" :label="$t('type')" :lstData="lstType" v-model="selectedType" > </BaseSelect>
            </v-col>

        </v-row>

        <v-row>
            <BaseGridView :headertype="1" ref='idGrid' 
                :height="limitHeight" :header="header" 
                :editable="false" :multiselect="true" :id="'idGrid1'"  
            ></BaseGridView>

        </v-row>
    </v-container>  
  </template> 
  
  
  
  
  
  
  <script>
  import HRBasicFilter from '@/components/part/10/controls/hr_basic_filter.vue';
  import Swal from 'sweetalert2/dist/sweetalert2.js'
  import 'sweetalert2/src/sweetalert2.scss'
  import moment, { months } from "moment";
  
  
    export default {
      layout: 'default',
      middleware: 'user',
  
      components: { 
        'hr-basic-filter' :HRBasicFilter ,
      },
  
      data: () => ({
          header:[],
          lstWG:[],
          lstWS:[],
          lstType:[],
          lstOrg: [],
  
          selectedWG: "ALL",
          selectedWS: "ALL",
          selectedType: "ALL",
          selectedFromDate:null,
          selectedToDate: null,
      }),
  
      computed:
      {
        user: function()
        {
            return this.$store.getters["auth/user"];
        },
        limitHeight() { return this.windowHeight / 3*2 },
       
      },
  
      created() {
        this.selectedCompany = this.user.TCO_COMPANY_PK;
        this.createHeader();
        // this.reportjs = require("./js/1211040.js");
        // if(!!this.reportjs) {
        //     Object.assign(this, this.reportjs.default);
        // }
      },
     
      methods: {
  
          async prepareCommonData(){
              this.lstWS = await this._getWorkShift(this.user.TCO_COMPANY_PK);
              this.lstWG = await this._getWorkGroup(this.user.TCO_COMPANY_PK);
              this.lstOrg = await this._getOrgByUser(this.user.PK);
  
              this.lstWS.push({PK:"ALL", TEXT:this.$t('select_all')});
              this.lstWG.push({PK:"ALL", TEXT:this.$t('select_all')});
              this.selectedWG = 'ALL';
              this.selectedWS = 'ALL';
  
              this.lstType = [
                  { CODE: "2", NAME: this.$t("in_lately") },
                  { CODE: "3", NAME: this.$t("out_early") },
                  //{ CODE: "6", NAME: this.$t("non_scan") },
                  { CODE: "ALL", NAME: this.$t("select_all") },
              ];
  
          },
  
          async createHeader(){
  
              await this.prepareCommonData();
  
              this.header = [
                  { title: this.$t("tco_org_pk" )     , field:"TCO_ORG_PK"        , editable: false  , type: "list", datasource: { KEY: 'PK', VALUE:'TEXT', data: this.lstOrg}, width:200},
                  { title: this.$t("emp_id" )         , field:"EMP_ID"            , editable: false  , type: ""},
                  { title: this.$t("full_name")       , field:"FULL_NAME"         , editable: false  , type: "", width:200},
                  { title: this.$t("thr_wg_pk" )     , field:"THR_WG_PK"          , editable: false  , type: ""},
                  { title: this.$t("thr_ws_pk" )     , field:"THR_WS_PK"          , editable: false  , type: "", width:300},
                  
                  { title: this.$t("work_dt" )     , field:"WORK_DT"          , editable: false  , type: "date" , cellclassname: this.changeBackground},
  
                  { title: this.$t("IN" )         , field:"IN"          , editable: false  , type: "",width:50},
                  { title: this.$t("OUT" )        , field:"OUT"          , editable: false  , type: "",width:50},
                  { title: this.$t("IN_LATELY" )     , field:"LATELY"          , editable: false  , type: "number",width:100},
                  { title: this.$t("OUT_EARLY" )      , field:"EARLY"          , editable: false  , type: "number",width:100},
                  { title: this.$t("NO_SCAN" )     , field:"NO_SCAN"          , editable: false  , type: ""},
                 
              ];
  
             
          },
          async onReport1(reportInfo, p_search) {
             // await this.print(this, reportInfo, p_search);
          },
        
          changeBackground(row, columnfield, value,rowdata){
              try {
                  if(rowdata.HOL_TYPE=='SUN') {
                       return "cellChanged1211040";
                  }
  
                  if(rowdata.HOL_TYPE=='HOL') {
                       return "cellChanged1211040_1";
                  }
                  return this.cellClassStatus(rowdata);
              } catch {}
            
          },
  
  
          async onSearch(p_search) {
              let pa = p_search;
  
              pa.push(this.selectedWG);
              pa.push(this.selectedWS);
              pa.push(this.selectedFromDate);
              pa.push(this.selectedToDate);
              pa.push(this.selectedType);
              
              const dso = {
                  type: 'grid',
                  selpro: 'hr_sel_1211060_late_early',
                  para: pa
              }
              this.$refs.idGrid.onSearch(dso);
          },
  
  
      } 
  
  
    }
  </script>
  <style>
      .cellChanged1211040 {
  
          background-color: #3dc2ff !important;
          color: #FFFFFF;
      }
      .cellChanged1211040_1 {
          background-color: #ffcb3d !important;
          color: #000000;
      }
  </style>