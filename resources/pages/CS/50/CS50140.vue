<template>
<v-container fluid class="px-0 pt-0" v-resize="onResize">
  <v-row no-gutters>
    <v-col cols="12">
    </v-col>  
  </v-row>  
   <v-row align="center" justify="space-between" no-gutters>               
                <v-col md="12">                 
                  <v-card class="pa-2 py-0 rounded" outlined tile>
                    <v-row class="pt-1" align="center" justify="space-between" >
                      
                        <v-col md="4" class="pt-2">
                         
                              <v-select
                                  v-model="modelSearch1.P_TCO_COMPANY_PK"
                                  :label="$t('company')"
                                  :items="dataList.lstCompany1"
                                  item-value="PK"
                                  item-text="TEXT"
                                  @change="onChangeField('lstCompany1')"
                                  dense
                                  
                                  hide-details
                              />
                            
                         
                        </v-col>
                        <v-col md="4" class="pt-2">
                          <v-text-field
                            v-model="modelSearch1.P_CONSIGNOR"
                            :label="$t('consignor')"                   
                            :readonly="_hasValue(modelSearch1.P_CONSIGNOR_PK)"
                            dense
                            hide-details
                            >
                             <template v-slot:append>
                                <BaseButton icon_type="reset" onlyIcon @onclick="onClearData('CUSTOMER01')" />           
                                <BaseButton icon_type="find" onlyIcon @onclick="onPopup('CUSTOMER01')" />
                            </template>
                           </v-text-field>
                        </v-col>    
                        <v-col cols="1" v-show="selectedTab=='0'">
                            <datePicker :label="$t('month')"  :type="'month'" @returnValue="month = $event"></datePicker>
                        </v-col>
                        <v-col cols="1" v-show="selectedTab=='1'">
                          <BaseDatePicker year :label="$t('year')" v-model="year" default />
                        </v-col> 
                       
                        <v-col cols="1" v-show="selectedTab=='1'">
                          <BaseDatePicker month :label="$t('from_month')" v-model="monthFrom" default />
                        </v-col>
                        <v-col cols="1" v-show="selectedTab=='1'">
                          <BaseDatePicker month :label="$t('to_month')" v-model="monthTo" default />
                        </v-col>

                        <v-col cols="1" v-show="selectedTab=='2'">
                          <BaseDatePicker year :label="$t('from_year')" v-model="from_year" default />
                        </v-col> 
                         <v-col cols="1" v-show="selectedTab=='2'">
                          <BaseDatePicker year :label="$t('from_year')" v-model="to_year" default />
                        </v-col> 
                        <v-col cols="1" v-show="selectedTab=='0'">
                          <BaseDatePicker  :label="$t('settle_from')" v-model="modelSearch1.P_STOCK_DATE_FROM" default />
                        </v-col>
                        <v-col cols="1" v-show="selectedTab=='0'">
                          <BaseDatePicker  :label="$t('settle_from')" v-model="modelSearch1.P_STOCK_DATE_TO" default />
                        </v-col>
                         
                       
                                                                        
                                                             
                    </v-row>
                                                
                  </v-card>
                 
                </v-col>
              </v-row>  
               <v-row align="center" justify="space-between" no-gutters>               
                <v-col md="12">                 
                  <v-card class="pa-2 py-0 rounded" outlined tile>
                    <v-row class="pt-1" align="center" justify="space-between" >
                      
                        <v-col md="4" class="pt-2">
                            <v-select
                              v-model="modelSearch1.P_TAC_ABPL_PK"
                              :label="$t('biz_center')"
                              :items="dataList.lstBizCenter1"
                              item-value="PK"
                              item-text="TEXT"
                              @change="onChangeField('lstBizCenter1')"
                              dense
                              hide-details
                          />
                         
                        </v-col>
                        <v-col md="4" class="pt-2">
                            <BaseSelect
                            :label="$t('category')"
                            v-model="modelSearch1.P_CATEGORY"
                            :lstData="lstServiceCategory"
                            item-text="NAME"
                            item-value="CODE"     
                            :text_all="$t('all')"      
                          />
                        </v-col>    
                        
                         <v-col md="3"  class="pt-0">
                           
                            <v-text-field
                            v-model="modelSearch1.P_ITEM_SEARCH"
                            :label="$t('Item')"  
                            @keypress.enter="onClickButton(1)"                                          
                            dense
                            hide-details
                            >
                           </v-text-field>
                                                                          
                        </v-col>     
                       
                                                                        
                       <v-col md="1" class="pt-2" align="right" justify="space-between">  
                          <v-row justify="end" class="mr-1">
                            <BaseButton icon_type="search" :btn_text="$t('search')" :disabled="isProcessing" @onclick="onClickButton1"/>
                          </v-row>                                         
                        </v-col>                                           
                    </v-row>
                                                
                  </v-card>
                 
                </v-col>
              </v-row>   
  <BaseTabs @tabchanged="onClickButton">
    <BaseTab :name="$t('daily')">
                       
              <v-row align="center" justify="space-between" class="pa-0">
                <v-col cols="12" class="pt-0">
                  <DataGridView
                    column-resizing-mode="widget"
                    ref="grdDetail01"                   
                    sel_procedure="CW_CS50140_DAILY_NOCACHE"
                    upd_procedure=""
                    @setDataSource="onAfterLoad"
                    select_mode="MultipleHideBox"
                    :auto_load="false"
                    :max_height="limitHeight + 50 "
                    @onRowPrepared="onRowPrepared"
                   
                    :filter_paras="[
                          this.modelSearch1.P_TCO_COMPANY_PK,
                          this.modelSearch1.P_TAC_ABPL_PK,                      
                          this.modelSearch1.P_CONSIGNOR_PK,
                          this.month,
                          this.modelSearch1.P_CATEGORY,
                          this.modelSearch1.P_ITEM_SEARCH,
                                                  
                      ]"                   
                  
                  :header="headers1"                        
                  />
                </v-col>
              </v-row>
    </BaseTab>
    <BaseTab :name="$t('monthly')">
                    
              <v-row align="center" justify="space-between" class="pa-0">
                <v-col cols="12" class="pt-0">
                  <DataGridView
                    column-resizing-mode="widget"
                    ref="grdDetail02"                   
                    sel_procedure="CW_CS50140_MON_NOCACHE"
                    upd_procedure=""
                    select_mode="MultipleHideBox"
                    :auto_load="false"
                    :max_height="limitHeight"
                    @onRowPrepared="onRowPrepared2"
                    @cellDblClick="onCellDbClick"
                    :filter_paras="[
                          this.modelSearch1.P_TCO_COMPANY_PK,
                          this.modelSearch1.P_TAC_ABPL_PK,                      
                          this.modelSearch1.P_CONSIGNOR_PK,
                          this.monthFrom,
                          this.monthTo,
                          this.modelSearch1.P_CATEGORY,
                          this.modelSearch1.P_ITEM_SEARCH,
                                                  
                      ]"                   
                    
                  :header="headers2"                        
                  />
                </v-col>
              </v-row>
    </BaseTab>
    <BaseTab :name="$t('yearly')">
                   
              <v-row align="center" justify="space-between" class="pa-0">
                <v-col cols="12" class="pt-0">
                  <DataGridView
                    column-resizing-mode="widget"
                    ref="grdDetail03"                   
                    sel_procedure="CW_CS50140_YEAR_NOCACHE"
                    upd_procedure=""
                    select_mode="MultipleHideBox"
                    :auto_load="false"
                    :max_height="limitHeight"
                    :filter_paras="[
                          this.modelSearch1.P_TCO_COMPANY_PK,
                          this.modelSearch1.P_TAC_ABPL_PK,                      
                          this.modelSearch1.P_CONSIGNOR_PK,
                          this.from_year,
                          this.to_year,
                          this.modelSearch1.P_CATEGORY,
                          this.modelSearch1.P_ITEM_SEARCH,
                                               
                      ]"                   
                    :update_paras="[ 
                      'PK'                       
                      ]"
                  :header="headers3"                        
                  />
                </v-col>
              </v-row>
    </BaseTab>
  </BaseTabs>  
       
    <partner-dialog ref="delitoDialog" @callBackData="callBackData" />
    
  </v-container>
</template>

<script>

import DateControlPicker from '@/components/control/DateControl';
import DatePicker from "@/components/control/DatePicker";

import PartnerDialog        from "@/components/dialog/PartnerDialog";
import CommonCode from "@/components/part/sy/co/syco001_common_code";
import Swal from "sweetalert2/dist/sweetalert2.js";
import "sweetalert2/src/sweetalert2.scss";



export default {
  layout: "default",
  middleware: "user",

  components: {
    "date-picker": DatePicker,
    'date-control': DateControlPicker,
    PartnerDialog,
    CommonCode
  },
  data: () => ({
    dataList: {
      lstCompany1: [],
      lstBizCenter1: [],
      lstStorage1: [],  
      selectList:[],
      selectedDatas:[],
      lstShowType: [],
      
    },
    selectedTab: "1",
    CustomerType: "",
    returnRows1: 0, 
    month: "",  
    dateType : "year",
    yyyy   : "", 
    mm     : "", 
    vl     : "", 
    to_year: "",
    from_year: "",
    monthFrom:  "01" + "-"+ new Date().toISOString().substr(0, 5).replace("-", ""),
    monthTo: new Date().toISOString().substr(0, 7).replace("-", ""),
    year: "",
    lstServiceCategory: [],
    modelSearch1:{
      P_TCO_COMPANY_PK: "",
      P_TAC_ABPL_PK: "",
      P_CONSIGNOR: "",
      P_CONSIGNOR_PK: "",
      P_ITEM_SEARCH: "",
      P_STOCK_DATE_FROM: "",
      P_STOCK_DATE_TO: "",
      P_SHOW_TYPE: ""  ,
      P_CATEGORY: "",     
    },
     
    objClick: "",
    headers1: [],
    headers2: [],
    headers3: [],
    cellDblClickGrdDetail: {}
  }),
  created() {
    /*TODO: */ 
    this.SYS_SEL_LIST_COMPANY([this.user.PK]);
    this.dataList.lstShowType = [{PK: "1", TEXT: this.$t("all_detail")}, {PK: "2", TEXT: this.$t("Consignor_Category") }, {PK: "3", TEXT: this.$t("Consignor") }]; 
    this.modelSearch1.P_SHOW_TYPE = "1";
    this.getListCodes();
    this.headers1 = [ {dataField: 'PARTNER_ID',caption: this.$t('consignorid'), allowEditing: false },           
                      {dataField: 'PARTNER_NAME',caption: this.$t('consignor_name'), allowEditing: false }, 
                      {dataField: 'CATEGORY_NM',caption: this.$t('category'), allowEditing: false , fixed: true},
    
                    ];
  },


  watch: {   
     month(val) {
      if (val) {
        this.modelSearch1.P_STOCK_DATE_FROM = val + "01";
        this.modelSearch1.P_STOCK_DATE_TO = val + this._maxDateOfMonth(val);
      }
    },
    year(val){
      if(val){
          this.monthFrom =val + "01" ;
          this.monthTo = val + "12";
      }

    },
  },
  mounted() {
  
    /*TODO: */
  },
  computed: {
    user() {
      return this.$store.getters["auth/user"];
    },
    limitHeight() {
      return this.windowHeight - 280;
    },
    cwCommonParam() {
      return {...this.$store.getters["auth/cwCommonParam"]}
    },
    
    
  },
  methods: {

    onCellDbClick(_event) { 
        this.cellDblClickGrdDetail = _event;
        this.objClick = _event.column.dataField;
        if (!this._hasValue(_event.data.TLG_IT_ITEM_PK))
        {
          return;
        }
       
            this.$refs.refViewDetail01Dialog.modelSearch1.P_TCO_COMPANY_PK = this.modelSearch1.TCO_COMPANY_PK;
            this.$refs.refViewDetail01Dialog.modelSearch1.P_TCO_BUSPLACE_PK = this.modelSearch1.TCO_BUSPLACE_PK;
            this.$refs.refViewDetail01Dialog.modelSearch1.P_TCO_BUSPARTNER_PK = this.modelSearch1.TCO_BUSPARTNER_PK ;
            this.$refs.refViewDetail01Dialog.modelSearch1.P_ITEM_PK = _event.data.TLG_IT_ITEM_PK  ;
            this.$refs.refViewDetail01Dialog.modelSearch1.P_ITEM_SEARCH = _event.data.ITEM_CODE + ' - ' +  _event.data.ITEM_NAME  ;
            this.$refs.refViewDetail01Dialog.modelSearch1.P_DATE1 = _event.data.DAILY_DATE ;
            this.$refs.refViewDetail01Dialog.modelSearch1.P_STOCK_DATE_FROM = _event.data.DAILY_DATE2 ;
            this.$refs.refViewDetail01Dialog.modelSearch1.P_STOCK_DATE_TO = _event.data.DAILY_DATE2 ;
            this.$refs.refViewDetail01Dialog.dialogIsShow = true;
                   
    }, 
    /**************************************/
    OnLoad()
    {
        this.monthTo = moment().format("YYYYMM");
        
    },
    /**************************************/
    onRowPrepared(e) 
    {      
      if(e.rowType === "data") {
        if(e.data.ORDERS === 0  && e.data.ISTOTAL === 0 )
        {
          e.rowElement.style.fontWeight = "bold"
          e.rowElement.style.background = "#FFE599"; // "#FFFF00";// "#0DEBF4";
        }
        else if(e.data.ISTOTAL === 0 && e.data.ORDERS ===1 ) 
        {
          e.rowElement.style.fontWeight = "bold"
          e.rowElement.style.background = "#FFF2CC"; //"#FFECD9";
        }
      
        else if(e.data.ISTOTAL === 1 && e.data.ORDERS === 4) 
        {
          e.rowElement.style.fontWeight = "bold"
          e.rowElement.style.background = "#FFFF00";// "#C0F40D";
        }
      }
    },
    onRowPrepared2(e) {  
       if(e.rowType === "data") {
      /* if(e.data.ISTOTAL === 1 ) 
        {
          e.rowElement.style.fontWeight = "bold"
          e.rowElement.style.background = "#FFF2CC"; //"#FFECD9";
        }    */ 
      }         
    },
    onAfterLoad()
    {
     
    },

    onClickLabel(obj){
      if(this.isPopYN)
      {
        return
      }
      switch(obj){
        case 'CUSTOMER01':
          this.CustomerType = obj;
          this.$refs.delitoDialog.dialogIsShow = true;
          break;    
      }
    },
    /*************** */
     onClickButton1() 
    {
      var  val = this.selectedTab;
     
        switch (val) 
       {
          case 0:
              this.$refs.grdDetail01.loadData();  
              setTimeout(() => {

              if (this.$refs.grdDetail01.getDataSource().length > 0) {
                var data = this.$refs.grdDetail01.getDataSource()[0];
                this.headers1 = [ {dataField: 'PARTNER_ID',caption: this.$t('consignorid'), allowEditing: false },           
                                {dataField: 'PARTNER_NAME',caption: this.$t('consignor_name'), allowEditing: false }, 
                                {dataField: 'CATEGORY_NM',caption: this.$t('category'), allowEditing: false , fixed: true},
                                {dataField: 'TTL_AMT',caption: this.$t('total_amt'), allowEditing: false, summaryTop: true, summaryType: 'sum', formatFloat: '0', },
                                ];
                var obj = {};
                //console.log(Object.keys(data));
                for (let index = 7; index < Object.keys(data).length - 2; index++) 
                {
                  var _dataField = Object.keys(data)[index];
                  obj = {
                    dataField: _dataField,
                    summaryTop: true,
                    summaryType: 'sum',
                    formatFloat: '0',
                    caption: _dataField.split("_")[1]
                  };

                  this.headers1.push(obj);

                }
                this.$refs.grdDetail01.reRender();
              }
            }, 1000);      
          break;    
          case 1:
              this.$refs.grdDetail02.loadData();  
              setTimeout(() => {

              if (this.$refs.grdDetail02.getDataSource().length > 0) {
                var data = this.$refs.grdDetail02.getDataSource()[0];
                this.headers2 = [ {dataField: 'PARTNER_ID',caption: this.$t('consignorid'), allowEditing: false },           
                                {dataField: 'PARTNER_NAME',caption: this.$t('consignor_name'), allowEditing: false }, 
                                {dataField: 'CATEGORY_NM',caption: this.$t('category'), allowEditing: false , fixed: true},
                                {dataField: 'TTL_AMT',caption: this.$t('total_amt'), allowEditing: false, summaryTop: true, summaryType: 'sum', formatFloat: '0', },
                                ];
                var obj = {};
                //console.log(Object.keys(data));
                for (let index = 7; index < Object.keys(data).length - 2; index++) 
                {
                  var _dataField = Object.keys(data)[index];
                  obj = {
                    dataField: _dataField,
                    summaryTop: true,
                    summaryType: 'sum',
                    formatFloat: '0',
                    caption: _dataField.split("_")[1]
                  };

                  this.headers2.push(obj);

                }
                this.$refs.grdDetail02.reRender();
              }
            }, 1000);         
          break; 
          case 2:
              this.$refs.grdDetail03.loadData();  
              setTimeout(() => {

              if (this.$refs.grdDetail03.getDataSource().length > 0) {
                var data = this.$refs.grdDetail03.getDataSource()[0];
                this.headers3 = [ {dataField: 'PARTNER_ID',caption: this.$t('consignorid'), allowEditing: false },           
                                {dataField: 'PARTNER_NAME',caption: this.$t('consignor_name'), allowEditing: false }, 
                                {dataField: 'CATEGORY_NM',caption: this.$t('category'), allowEditing: false , fixed: true},
                                {dataField: 'TTL_AMT',caption: this.$t('total_amt'), allowEditing: false, summaryTop: true, summaryType: 'sum', formatFloat: '0', },
                                ];
                var obj = {};
                //console.log(Object.keys(data));
                for (let index = 7; index < Object.keys(data).length - 2; index++) 
                {
                  var _dataField = Object.keys(data)[index];
                  obj = {
                    dataField: _dataField,
                    summaryTop: true,
                    summaryType: 'sum',
                    formatFloat: '0',
                    caption: _dataField.split("_")[1]
                  };

                  this.headers3.push(obj);

                }
                this.$refs.grdDetail03.reRender();
              }
            }, 1000);          
          break;                            
             
      }
    },
    /************************ */
    onClickButton(val) 
    {
      this.selectedTab = val;
     
       switch (val) 
       {
          case 0:
              this.$refs.grdDetail01.loadData();  
              setTimeout(() => {

              if (this.$refs.grdDetail01.getDataSource().length > 0) {
                var data = this.$refs.grdDetail01.getDataSource()[0];
                this.headers1 = [ {dataField: 'PARTNER_ID',caption: this.$t('consignorid'), allowEditing: false },           
                                {dataField: 'PARTNER_NAME',caption: this.$t('consignor_name'), allowEditing: false }, 
                                {dataField: 'CATEGORY_NM',caption: this.$t('category'), allowEditing: false , fixed: true},
                                {dataField: 'TTL_AMT',caption: this.$t('total_amt'), allowEditing: false, summaryTop: true, summaryType: 'sum', formatFloat: '0', },
                                ];
                var obj = {};
                //console.log(Object.keys(data));
                for (let index = 7; index < Object.keys(data).length - 2; index++) 
                {
                  var _dataField = Object.keys(data)[index];
                  obj = {
                    dataField: _dataField,
                    summaryTop: true,
                    summaryType: 'sum',
                    formatFloat: '0',
                    caption: _dataField.split("_")[1]
                  };

                  this.headers1.push(obj);

                }
                this.$refs.grdDetail01.reRender();
              }
            }, 1000);      
          break;    
          case 1:
              this.$refs.grdDetail02.loadData();  
              setTimeout(() => {

              if (this.$refs.grdDetail02.getDataSource().length > 0) {
                var data = this.$refs.grdDetail02.getDataSource()[0];
                this.headers2 = [ {dataField: 'PARTNER_ID',caption: this.$t('consignorid'), allowEditing: false },           
                                {dataField: 'PARTNER_NAME',caption: this.$t('consignor_name'), allowEditing: false }, 
                                {dataField: 'CATEGORY_NM',caption: this.$t('category'), allowEditing: false , fixed: true},
                                {dataField: 'TTL_AMT',caption: this.$t('total_amt'), allowEditing: false, summaryTop: true, summaryType: 'sum', formatFloat: '0', },
                                ];
                var obj = {};
                //console.log(Object.keys(data));
                for (let index = 7; index < Object.keys(data).length - 2; index++) 
                {
                  var _dataField = Object.keys(data)[index];
                  obj = {
                    dataField: _dataField,
                    summaryTop: true,
                    summaryType: 'sum',
                    formatFloat: '0',
                    caption: _dataField.split("_")[1]
                  };

                  this.headers2.push(obj);

                }
                this.$refs.grdDetail02.reRender();
              }
            }, 1000);         
          break; 
          case 2:
              this.$refs.grdDetail03.loadData();  
              setTimeout(() => {

              if (this.$refs.grdDetail03.getDataSource().length > 0) {
                var data = this.$refs.grdDetail03.getDataSource()[0];
                this.headers3 = [ {dataField: 'PARTNER_ID',caption: this.$t('consignorid'), allowEditing: false },           
                                {dataField: 'PARTNER_NAME',caption: this.$t('consignor_name'), allowEditing: false }, 
                                {dataField: 'CATEGORY_NM',caption: this.$t('category'), allowEditing: false , fixed: true},
                                {dataField: 'TTL_AMT',caption: this.$t('total_amt'), allowEditing: false, summaryTop: true, summaryType: 'sum', formatFloat: '0', },
                                ];
                var obj = {};
                //console.log(Object.keys(data));
                for (let index = 7; index < Object.keys(data).length - 2; index++) 
                {
                  var _dataField = Object.keys(data)[index];
                  obj = {
                    dataField: _dataField,
                    summaryTop: true,
                    summaryType: 'sum',
                    formatFloat: '0',
                    caption: _dataField.split("_")[1]
                  };

                  this.headers3.push(obj);

                }
                this.$refs.grdDetail03.reRender();
              }
            }, 1000);          
          break;                            
             
      }
    },

    onChangeField(obj) {
      switch (obj) {   
        case "lstCompany1":
          this.LG_SEL_WMS_BIZ([
            this.modelSearch1.P_TCO_COMPANY_PK
          ]);
          break; 
        case "lstBizCenter1":
          this.LG_GET_STORAGE_COMM2([
            this.modelSearch1.P_TCO_COMPANY_PK, this.modelSearch1.P_TAC_ABPL_PK
          ]);
          break;          
      }
    },

  /*NOTE: */
   
    /*NOTE: */
    async SYS_SEL_LIST_COMPANY(_param) {
      const dso = {
        type: "list",
        selpro: "SYS_SEL_LIST_COMPANY",
        para: _param,
      };
      this.dataList.lstCompany1 = await this._dsoCall(dso, "select", false);
      if (this.dataList.lstCompany1.length > 0) {
        this.modelSearch1.P_TCO_COMPANY_PK = this.dataList.lstCompany1[0]["PK"];        
      }
      this.onChangeField("lstCompany1");
    },
    /*NOTE: */
    async LG_SEL_WMS_BIZ(_param) {
      const dso = {
        type: "list",
        selpro: "LG_SEL_WMS_BIZ",
        para: _param,
      };
      this.dataList.lstBizCenter1 = await this._dsoCall(dso, "select", false);
      // this.dataList.lstBizCenter1.unshift({ PK: "", TEXT: "All" });
      if (this.dataList.lstBizCenter1.length > 0) {
        this.modelSearch1.P_TAC_ABPL_PK = this.dataList.lstBizCenter1[0]["PK"];        
      }    
      this.onChangeField("lstBizCenter1");
    },
     /*NOTE: */
    async LG_GET_STORAGE_COMM2(_param) {
      const dso = {
        type: "list",
        selpro: "LG_GET_STORAGE_COMM2",
        para: _param,
      };
      this.dataList.lstStorage1 = await this._dsoCall(dso, "select", false);
      this.dataList.lstStorage1.unshift({ PK: "", TEXT: "All" });
      if (this.dataList.lstStorage1.length > 0) {
        this.modelSearch1.P_TLG_IN_STORAGE_PK = this.dataList.lstStorage1[0]["PK"];        
      }    
      //this.$refs.grdDetail01.reRender(); 
    },
    async getListCodes() {
      let lstCommoncode = await this._getCommonCode2( ['CS0018','CS0025'],  this.user.TCO_COMPANY_PK  );
      //this.lstServiceType= lstCommoncode[0];
      this.lstServiceCategory= lstCommoncode[1];        
    },
    /*NOTE: */
    onPopup(obj){    
      this.objClick = obj;
      switch(obj){        
        case 'CUSTOMER01': 
        case 'CUSTOMER02':         
          this.$refs.delitoDialog.dialogIsShow = true;
          break;      
      }
    },
    callBackData(item) {      
      if(item){    
        if (this.objClick == 'CUSTOMER01')
        {
          this.modelSearch1.P_CONSIGNOR_PK = item.PK;
          this.modelSearch1.P_CONSIGNOR = item.PARTNER_ID+" - "+item.PARTNER_NAME;                           
        }      
        else if (this.objClick == 'CUSTOMER02')
        {
          this.modelSearch2.P_CONSIGNOR_PK = item.PK;
          this.modelSearch2.P_CONSIGNOR = item.PARTNER_ID+" - "+item.PARTNER_NAME;                           
        }       
      }
    },

    onClearData(obj)
    {    
      switch (obj){
        case 'CUSTOMER01':
          this.modelSearch1.P_CONSIGNOR = "";
          this.modelSearch1.P_CONSIGNOR_PK = "";        
        break;
        case 'CUSTOMER02':
          this.modelSearch2.P_CONSIGNOR = "";
          this.modelSearch2.P_CONSIGNOR_PK = "";        
        break;
      }  
       
    },

     async onReport1() {
       if (!this._hasValue(this.modelSearch1.P_CONSIGNOR_PK))
       {
        //  this.showNotification(
        //       "danger",
        //       this.$t("please_select_one_consignor"),
        //       "",
        //       4000
        //     );
        //  return;
       }
        let p_param = [
          this.modelSearch1.P_TCO_COMPANY_PK,
                          this.modelSearch1.P_TAC_ABPL_PK,                      
                          this.modelSearch1.P_CONSIGNOR,
                          this.modelSearch1.P_CONSIGNOR_PK,
                          this.modelSearch1.P_STOCK_DATE_FROM,
                          this.modelSearch1.P_STOCK_DATE_TO,
                          this.modelSearch1.P_ITEM_SEARCH,
                          this.modelSearch1.P_SHOW_TYPE
        ];
        let report_no = "01";
        let report_path = "";
        let report_name = "";
        let report_name_ext = "pdf";                  
        let excel = [];


        switch(report_no) { 
          case "01": {
            report_path = "report/CS/80/rpt_CS80070_01.xlsx"; 
            report_name = "rpt_CS80070_01." + report_name_ext; 
            excel = [
              //sheet1 
              {
                sheet: 1,               
                insertRange: [
                  { range: "A1:O3", proc: "CW_RPT_BUSPLACE_INFO", params: [this.modelSearch1.P_TAC_ABPL_PK]  },//header
                  { range: "A6:O7", proc: "CW_RPT_CS80070_01_1_NOCACHE", params: [...p_param]  },//master
                ],
                insertRows: [
                  {                      
                    startRow: 10, proc: "CW_RPT_CS80070v2_01_2_NOCACHE", params: [...p_param], stringColumns: [ "ITEM_CODE","ITEM_NAME"], subStyle: { font : {   bold: true, }, fill: {
                                        type: 'pattern',
                                        pattern:'solid',
                                        fgColor : { argb: 'FFE599'},
                                        bgColor : { argb: 'FFE599'}
                                      } } 
                  }
                ],
              },
            ];

            break;
          }

          default: report_path=""; break;
        }

        if(!report_path) {
          this.showNotification(
              "danger",
              this.$t("please_select_report"),
              "",
              4000
            );
          return;
        }

        const res = await this.$axios.$get('/dso/makereport', { responseType: "blob", params:{ template:  report_path ,excel: JSON.stringify(excel), convert: report_name_ext  } }  );
        if(res){
          this._ExcelSaveAs(res, report_name);         
        } else {
          
          this.showNotification(
            "danger",
            this.$t("fail_to_export_report"),
            "",
            4000
          );
        }

      },


     async onReport2() {
       if (!this._hasValue(this.modelSearch2.P_CONSIGNOR_PK))
       {
         this.showNotification(
              "danger",
              this.$t("please_select_one_consignor"),
              "",
              4000
            );
         return;
       }
        let p_param = [
          this.modelSearch1.P_TCO_COMPANY_PK,
                          this.modelSearch1.P_TAC_ABPL_PK,                      
                          this.modelSearch2.P_CONSIGNOR,
                          this.modelSearch2.P_CONSIGNOR_PK,
                          this.modelSearch2.P_STOCK_DATE_FROM,
                          this.modelSearch2.P_STOCK_DATE_TO,
                          this.modelSearch2.P_ITEM_SEARCH
        ];
        let report_no = "01";
        let report_path = "";
        let report_name = "";
        let report_name_ext = "pdf";                  
        let excel = [];


        switch(report_no) { 
          case "01": {
            report_path = "report/CS/80/rpt_CS80070_02.xlsx"; 
            report_name = "rpt_CS80070_02." + report_name_ext; 
            excel = [
              //sheet1 
              {
                sheet: 1,               
                insertRange: [
                  { range: "A1:O3", proc: "CW_RPT_BUSPLACE_INFO", params: [this.modelSearch1.P_TAC_ABPL_PK]  },//header
                  { range: "A6:O7", proc: "CW_RPT_CS80070V2_02_1_NOCACHE", params: [...p_param]  },//master
                ],
                insertRows: [
                  {                      
                    startRow: 10, proc: "CW_RPT_CS80070v2_02_2_NOCACHE", params: [...p_param], stringColumns: [ "ITEM_CODE","ITEM_NAME"], subStyle: { font : {   bold: true, }, fill: {
                                        type: 'pattern',
                                        pattern:'solid',
                                        fgColor : { argb: 'FFE599'},
                                        bgColor : { argb: 'FFE599'}
                                      } } 
                  }
                ],
              },
            ];

            break;
          }

          default: report_path=""; break;
        }

        if(!report_path) {
          this.showNotification(
              "danger",
              this.$t("please_select_report"),
              "",
              4000
            );
          return;
        }

        const res = await this.$axios.$get('/dso/makereport', { responseType: "blob", params:{ template:  report_path ,excel: JSON.stringify(excel), convert: report_name_ext  } }  );
        if(res){
          this._ExcelSaveAs(res, report_name);         
        } else {
          
          this.showNotification(
            "danger",
            this.$t("fail_to_export_report"),
            "",
            4000
          );
        }

      },

  }
};
</script>

<style>
.btn {
  min-width: 100px;
  min-height: 30px;
  max-width: 100px;
  max-height: 30px;
}
</style>
