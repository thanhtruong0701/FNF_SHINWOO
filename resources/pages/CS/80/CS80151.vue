<template>
  <v-container fluid class="px-0 pt-0" v-resize="onResize">
     <BaseTabs>
      <BaseTab :name="$t('tab_detail')">
              <v-row align="center" justify="space-between" no-gutters>               
                <v-col md="12">                 
                  <v-card class="pa-2 py-0 rounded" outlined tile>
                    <v-row class="pt-1" align="center" justify="space-between" >
                        <v-col md="4" class="pt-2">
                          <v-select
                              v-model="tab01.P_TCO_COMPANY_PK"
                              :label="$t('company')"
                              :items="dataList.lstCompany1"
                              item-value="PK"
                              item-text="TEXT"
                              @change="onChangeField('lstCompany1')"
                              dense
                              
                              hide-details
                          />
                        </v-col>
                        <v-col md="2" class="pt-2">
                          <v-select
                              v-model="tab01.P_TAC_ABPL_PK"
                              :label="$t('biz_center')"
                              :items="dataList.lstBizCenter1"
                              item-value="PK"
                              item-text="TEXT"
                             
                              dense
                              hide-details
                          />
                        </v-col>
                        <v-col md="4" class="pt-0">
                          <v-text-field
                            v-model="tab01.P_CONSIGNOR"
                            :label="$t('consignor')"                   
                            :readonly="_hasValue(tab01.P_CONSIGNOR_PK)"
                            dense
                            hide-details
                            >
                             <template v-slot:append>
                                <BaseButton icon_type="reset" onlyIcon @onclick="onClearData('CUSTOMER01')" />           
                                <BaseButton icon_type="find" onlyIcon @onclick="onPopup('CUSTOMER01')" />
                            </template>
                           </v-text-field>
                        </v-col>                                                                   
                        <v-col md="2" class="pt-0" align="right" justify="space-between">  
                          <v-row justify="end" class="mr-1">
                            <BaseButton icon_type="search" :btn_text="$t('search')" :disabled="isProcessing" @onclick="onClickButton('btnSearch1')"/>                            
                            <BaseButton icon_type="print" :btn_text="$t('print')" :disabled="isProcessing"  @onclick="onReport1" />
                          </v-row>                                         
                        </v-col>                                          
                    </v-row>
                    <v-row class="pt-1" align="center" justify="space-between" >                        
                        <v-col md="2" class="pt-0">
                          <v-text-field
                            v-model="tab01.P_RO_NO"
                            :label="$t('ro_no')"                   
                            clearable
                            dense
                            hide-details
                            @keypress.enter="onClickButton('btnSearch1')" 
                          />
                        </v-col>     
                        <v-col md="1"  class="pt-0">
                          <BaseDatePicker :label="$t('ro_date_from')" v-model="tab01.P_STOCK_DATE_FROM" />                                                                        
                        </v-col>     
                        <v-col md="1"  class="pt-0">
                          <BaseDatePicker :label="$t('ro_date_to')" v-model="tab01.P_STOCK_DATE_TO" />                                                                       
                        </v-col>
                        <v-col md="1"  class="pt-0">
                          <BaseDatePicker :label="$t('manu_date_from')" v-model="tab01.P_MANU_DATE_FROM" />                                                                        
                        </v-col>     
                        <v-col md="1"  class="pt-0">
                          <BaseDatePicker :label="$t('manu_date_to')" v-model="tab01.P_MANU_DATE_TO" />                                                                       
                        </v-col>
                        <v-col md="1"  class="pt-0">
                          <BaseDatePicker :label="$t('expire_date_from')" v-model="tab01.P_EXP_DATE_FROM" />                                                                        
                        </v-col>     
                        <v-col md="1"  class="pt-0">
                          <BaseDatePicker :label="$t('expire_date_to')" v-model="tab01.P_EXP_DATE_TO" />                                                                       
                        </v-col>
                         <v-col md="2" class="pt-0">
                          <BaseInput :label="$t('reference')" v-model="tab01.P_REFERENCE" @keyPressEnter="onClickButton('btnSearch1')" />                         
                        </v-col>  
                         <v-col md="2" class="pt-0">
                          <v-text-field
                            v-model="tab01.P_ITEM"
                            :label="$t('item')"                   
                            :readonly="_hasValue(tab01.P_ITEM_PK)"
                            dense
                            hide-details
                            >
                             <template v-slot:append>
                                <BaseButton icon_type="reset" onlyIcon @onclick="onClearData('ITEM')" />           
                                <BaseButton icon_type="find" onlyIcon @onclick="onPopup('ITEM')" />
                            </template>
                           </v-text-field>
                        </v-col>                                                           
                        <v-col md="2" class="pt-0">                         
                        </v-col>                                               
                    </v-row>                                
                  </v-card>
                 
                </v-col>
              </v-row>              
              <v-row align="center" justify="space-between" class="pa-0">
                <v-col cols="12" class="pt-0">
                  <DataGridView
                    column-resizing-mode="widget"
                    ref="grdDetail01"                   
                    sel_procedure="CW_SEL_CS80151_1_NOCACHE"
                    upd_procedure=""
                    @setDataSource="onAfterLoad"
                    select_mode="MultipleHideBox"
                    :auto_load="false"
                    :max_height="limitHeight"
                    @onRowPrepared="onRowPrepared"
                    :filter_paras="[
                          this.tab01.P_TCO_COMPANY_PK,
                          this.tab01.P_TAC_ABPL_PK,                      
                          this.tab01.P_CONSIGNOR,
                          this.tab01.P_CONSIGNOR_PK,
                          this.tab01.P_RO_NO,
                          this.tab01.P_STOCK_DATE_FROM,
                          this.tab01.P_STOCK_DATE_TO,                          
                          this.tab01.P_ITEM,
                          this.tab01.P_ITEM_PK,                                                  
                          this.tab01.P_MANU_DATE_FROM,
                          this.tab01.P_MANU_DATE_TO,
                          this.tab01.P_EXP_DATE_FROM,
                          this.tab01.P_EXP_DATE_TO,
                          this.tab01.P_REFERENCE
                      ]"                   
                    :update_paras="[ 
                      'PK'                       
                      ]"
                  :header="[                                    
                    {dataField: 'RO_NO',caption: this.$t('ro_no'), allowEditing: false },      
                    {dataField: 'RO_DATE',caption: this.$t('ro_date'), allowEditing: false},                                  
                    {dataField: 'ITEM_CODE',caption: this.$t('item_code'), allowEditing: false },
                    {dataField: 'ITEM_NAME',caption: this.$t('item_name'), allowEditing: false },
                    {dataField: 'UOM',caption: this.$t('unit'), allowEditing: false },
                    {dataField: 'MANUFACT_DATE',caption: this.$t('manu_date'), allowEditing: true},    
                    {dataField: 'EXPIRE_DATE',caption: this.$t('expire_date'), allowEditing: false}    , 
                    {dataField: 'REF_NO',caption: this.$t('reference'), allowEditing: false}    , 
                    {dataField: 'W_COUNT',caption: this.$t('w_count'), allowEditing: false, formatFloat: this.cwCommonParam.CW_F_NUM1 },                    
                    {dataField: 'PALLET_NO',caption: this.$t('pallet_no'), allowEditing: false },
                    {dataField: 'STOCK_QTY',caption: this.$t('Qty'), allowEditing: false, formatFloat: this.cwCommonParam.CW_F_NUM2  },
                    {dataField: 'STOCK_TOTAL_WEIGHT',caption: this.$t('total_weight'), allowEditing: false, formatFloat: this.cwCommonParam.CW_F_NUM3  },
                    {dataField: 'G_W_COUNT',caption: this.$t('gross_weight_count'), allowEditing: false, formatFloat: this.cwCommonParam.CW_F_NUM1  }                   
                  ]"                        
                  />
                </v-col>
              </v-row>            
      </BaseTab>
       <BaseTab :name="$t('tab_summary')">
              <v-row align="center" justify="space-between" no-gutters>               
                <v-col md="12">                 
                  <v-card class="pa-2 py-0 rounded" outlined tile>
                    <v-row class="pt-1" align="center" justify="space-between" >
                        <v-col md="4" class="pt-2">
                          <v-select
                              v-model="tab02.P_TCO_COMPANY_PK"
                              :label="$t('company')"
                              :items="dataList.lstCompany1"
                              item-value="PK"
                              item-text="TEXT"
                              @change="onChangeField('lstCompany2')"
                              dense
                              
                              hide-details
                          />
                        </v-col>
                        <v-col md="2" class="pt-2">
                          <v-select
                              v-model="tab02.P_TAC_ABPL_PK"
                              :label="$t('biz_center')"
                              :items="dataList.lstBizCenter1"
                              item-value="PK"
                              item-text="TEXT"                            
                              dense
                              hide-details
                          />
                        </v-col>
                        <v-col md="4" class="pt-0">
                          <v-text-field
                            v-model="tab02.P_CONSIGNOR"
                            :label="$t('consignor')"                   
                            :readonly="_hasValue(tab02.P_CONSIGNOR_PK)"
                            dense
                            hide-details
                            >
                             <template v-slot:append>
                                <BaseButton icon_type="reset" onlyIcon @onclick="onClearData('CUSTOMER02')" />           
                                <BaseButton icon_type="find" onlyIcon @onclick="onPopup('CUSTOMER02')" />
                            </template>
                           </v-text-field>
                        </v-col>                                                                   
                        <v-col md="2" class="pt-0" align="right" justify="space-between">  
                          <v-row justify="end" class="mr-1">
                            <BaseButton icon_type="search" :btn_text="$t('search')" :disabled="isProcessing" @onclick="onClickButton('btnSearch2')"/> 
                            <BaseButton icon_type="print" :btn_text="$t('print')" :disabled="isProcessing"  @onclick="onReport2" />                           
                          </v-row>                                         
                        </v-col>                                          
                    </v-row>
                    <v-row class="pt-1" align="center" justify="space-between" >                        
                        <v-col md="2" class="pt-0">
                          <v-text-field
                            v-model="tab02.P_RO_NO"
                            :label="$t('ro_no')"                   
                            clearable
                            dense
                            hide-details
                            @keypress.enter="onClickButton('btnSearch2')" 
                          />
                        </v-col>     
                        <v-col md="1"  class="pt-0">
                          <BaseDatePicker :label="$t('ro_date_from')" v-model="tab02.P_STOCK_DATE_FROM" />                                                                        
                        </v-col>     
                        <v-col md="1"  class="pt-0">
                          <BaseDatePicker :label="$t('ro_date_to')" v-model="tab02.P_STOCK_DATE_TO" />                                                                       
                        </v-col>
                        <v-col md="1"  class="pt-0">
                          <BaseDatePicker :label="$t('manu_date_from')" v-model="tab02.P_MANU_DATE_FROM" />                                                                        
                        </v-col>     
                        <v-col md="1"  class="pt-0">
                          <BaseDatePicker :label="$t('manu_date_to')" v-model="tab02.P_MANU_DATE_TO" />                                                                       
                        </v-col>
                        <v-col md="1"  class="pt-0">
                          <BaseDatePicker :label="$t('expire_date_from')" v-model="tab02.P_EXP_DATE_FROM" />                                                                        
                        </v-col>     
                        <v-col md="1"  class="pt-0">
                          <BaseDatePicker :label="$t('expire_date_to')" v-model="tab02.P_EXP_DATE_TO" />                                                                       
                        </v-col>
                         <v-col md="2" class="pt-0">
                          <BaseInput :label="$t('reference')" v-model="tab02.P_REFERENCE" @keyPressEnter="onClickButton('btnSearch2')" />                         
                        </v-col>  
                         <v-col md="2" class="pt-0">
                          <v-text-field
                            v-model="tab02.P_ITEM"
                            :label="$t('item')"                   
                            :readonly="_hasValue(tab02.P_ITEM_PK)"
                            dense
                            hide-details
                            >
                             <template v-slot:append>
                                <BaseButton icon_type="reset" onlyIcon @onclick="onClearData('ITEM2')" />           
                                <BaseButton icon_type="find" onlyIcon @onclick="onPopup('ITEM2')" />
                            </template>
                           </v-text-field>
                        </v-col>                                                           
                        <v-col md="2" class="pt-0">                         
                        </v-col>                                               
                    </v-row>                                
                  </v-card>
                 
                </v-col>
              </v-row>              
              <v-row align="center" justify="space-between" class="pa-0">
                <v-col cols="12" class="pt-0">
                  <DataGridView
                    column-resizing-mode="widget"
                    ref="grdDetail02"                   
                    sel_procedure="CW_SEL_CS80151_2_NOCACHE"
                    upd_procedure=""
                    @setDataSource="onAfterLoad"
                    select_mode="MultipleHideBox"
                    :auto_load="false"
                    :max_height="limitHeight"
                    @onRowPrepared="onRowPrepared"
                    :filter_paras="[
                          this.tab02.P_TCO_COMPANY_PK,
                          this.tab02.P_TAC_ABPL_PK,                      
                          this.tab02.P_CONSIGNOR,
                          this.tab02.P_CONSIGNOR_PK,
                          this.tab02.P_RO_NO,
                          this.tab02.P_STOCK_DATE_FROM,
                          this.tab02.P_STOCK_DATE_TO,                          
                          this.tab02.P_ITEM,
                          this.tab02.P_ITEM_PK,                                                  
                          this.tab02.P_MANU_DATE_FROM,
                          this.tab02.P_MANU_DATE_TO,
                          this.tab02.P_EXP_DATE_FROM,
                          this.tab02.P_EXP_DATE_TO,
                          this.tab02.P_REFERENCE
                      ]"                   
                    :update_paras="[ 
                      'PK'                       
                      ]"
                  :header="[                                    
                    {dataField: 'RO_NO',caption: this.$t('ro_no'), allowEditing: false },      
                    {dataField: 'RO_DATE',caption: this.$t('ro_date'), allowEditing: false },                                  
                    {dataField: 'ITEM_CODE',caption: this.$t('item_code'), allowEditing: false },
                    {dataField: 'ITEM_NAME',caption: this.$t('item_name'), allowEditing: false },
                    {dataField: 'UOM',caption: this.$t('unit'), allowEditing: false },
                    {dataField: 'MANUFACT_DATE',caption: this.$t('manu_date'), allowEditing: true },    
                    {dataField: 'EXPIRE_DATE',caption: this.$t('expire_date'), allowEditing: false }    , 
                    {dataField: 'REF_NO',caption: this.$t('reference'), allowEditing: false}    , 
                    {dataField: 'W_COUNT',caption: this.$t('w_count'), allowEditing: false, formatFloat: this.cwCommonParam.CW_F_NUM1 },                    
                    {dataField: 'PALLET_QTY',caption: this.$t('plts_qty'), allowEditing: false, formatFloat: '0' },
                    {dataField: 'STOCK_QTY',caption: this.$t('Qty'), allowEditing: false, formatFloat: this.cwCommonParam.CW_F_NUM2  },
                    {dataField: 'STOCK_TOTAL_WEIGHT',caption: this.$t('total_weight'), allowEditing: false, formatFloat: this.cwCommonParam.CW_F_NUM3  },
                    {dataField: 'G_W_COUNT',caption: this.$t('gross_weight_count'), allowEditing: false, formatFloat: this.cwCommonParam.CW_F_NUM1  }                   
                  ]"                        
                  />
                </v-col>
              </v-row>            
      </BaseTab>
     </BaseTabs>      
       
    <partner-dialog ref="delitoDialog" @callBackData="callBackData" />
    <partner-item-dialog ref="refPartnerItemDialog"  @callBackData="callBackPartnerItem" />
  </v-container>
</template>

<script>

import PartnerDialog from '@/components/dialog/CWPartnerDialog';
import PartnerItemDialog from '@/pages/CS/10/CS10040_POP01';

export default {
  layout: "default",
  middleware: "user",

  components: {
    PartnerDialog,
    PartnerItemDialog
  },
  data: () => ({
    dataList: {
      lstCompany1: [],
      lstBizCenter1: [],
      lstBizCenter2: [],
      lstStorage1: [],  
      selectList:[],
      selectedDatas:[]
    },
    selectedTab: "1",
    CustomerType: "",
    returnRows: 0,   
    tab01:{
      P_TCO_COMPANY_PK: "",
      P_TAC_ABPL_PK: "",
      P_TLG_IN_STORAGE_PK: "",
      P_LOCATION: "",      
      P_CONSIGNOR: "",
      P_CONSIGNOR_PK: "",
      P_RO_NO: "",
      P_RESULT_NO: "",
      P_PALLET_NO: "",
      P_STOCK_DATE_FROM: "",
      P_STOCK_DATE_TO: "",
      P_ITEM: "",
      P_ITEM_PK: "",      
      P_MANU_DATE_FROM: "",
      P_MANU_DATE_TO: "",
      P_EXP_DATE_FROM: "",
      P_EXP_DATE_TO: "", 
      P_REFERENCE: ""
    },
    tab02:{
      P_TCO_COMPANY_PK: "",
      P_TAC_ABPL_PK: "",
      P_TLG_IN_STORAGE_PK: "",
      P_LOCATION: "",      
      P_CONSIGNOR: "",
      P_CONSIGNOR_PK: "",
      P_RO_NO: "",
      P_RESULT_NO: "",
      P_PALLET_NO: "",
      P_STOCK_DATE_FROM: "",
      P_STOCK_DATE_TO: "",
      P_ITEM: "",
      P_ITEM_PK: "",      
      P_MANU_DATE_FROM: "",
      P_MANU_DATE_TO: "",
      P_EXP_DATE_FROM: "",
      P_EXP_DATE_TO: "", 
      P_REFERENCE: ""
    },
    objClick: "",
    
    cellDblClickGrdDetail: {}
  }),
  created() {
    /*TODO: */ 
    this.SYS_SEL_LIST_COMPANY([this.user.PK]); 
  },


  watch: {   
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
    }
  },
  methods: {
    onRowPrepared(e) {      
      if(e.rowType === "data") {
        if(e.data.ISTOTAL === 1) {
          e.rowElement.style.fontWeight = "bold"
          e.rowElement.style.background = "#FFECD9";
        }
      }
    },
    onAfterLoad()
    {
      this.returnRows = this.$refs.grdDetail01.getDataSource().length;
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

    onClickButton(obj) {
      switch (obj) {
        case "btnSearch1":
          if (!this._hasValue(this.tab01.P_CONSIGNOR_PK))
          {
            this.showNotification(
                  "danger",
                  this.$t("please_select_one_consignor"),
                  "",
                  4000
                );
            return;
          }
          this.$refs.grdDetail01.loadData();        
          break;     
        case "btnSearch2":
          if (!this._hasValue(this.tab02.P_CONSIGNOR_PK))
          {
            this.showNotification(
                  "danger",
                  this.$t("please_select_one_consignor"),
                  "",
                  4000
                );
            return;
          }
          this.$refs.grdDetail02.loadData();        
          break;                            
        case "btnAgreeCF":    
          if (this.objClick == "btnSave") {
            this.$refs.grdDetail01.saveData();          
          } else if (this.objClick == "btnDelete") {
            this.$refs.grdDetail01.deleteRows2();
          } 
          
          break;        
      }
    },

    onChangeField(obj) {
      switch (obj) {   
        case "lstCompany1":
          this.LG_SEL_WMS_BIZ([
            this.tab01.P_TCO_COMPANY_PK
          ]);
          break; 
        case "lstCompany2":
          this.LG_SEL_WMS_BIZ([
            this.tab02.P_TCO_COMPANY_PK
          ]);
          break;   
        case "lstBizCenter1":
          this.LG_GET_STORAGE_COMM2([
            this.tab01.P_TCO_COMPANY_PK, this.tab01.P_TAC_ABPL_PK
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
        this.tab01.P_TCO_COMPANY_PK = this.dataList.lstCompany1[0]["PK"];    
        this.tab02.P_TCO_COMPANY_PK = this.dataList.lstCompany1[0]["PK"];        
      }
      this.onChangeField("lstCompany1");
      this.onChangeField("lstCompany2");
    },
    /*NOTE: */
    async LG_SEL_WMS_BIZ(_param) {
      const dso = {
        type: "list",
        selpro: "LG_SEL_WMS_BIZ",
        para: _param,
      };
      this.dataList.lstBizCenter1 = await this._dsoCall(dso, "select", false);
      if (this.dataList.lstBizCenter1.length > 0) {
        this.tab01.P_TAC_ABPL_PK = this.dataList.lstBizCenter1[0]["PK"];        
      }    
     // this.onChangeField("lstBizCenter1");
    },
    async LG_SEL_WMS_BIZ2(_param) {
      const dso = {
        type: "list",
        selpro: "LG_SEL_WMS_BIZ",
        para: _param,
      };
      this.dataList.lstBizCenter2 = await this._dsoCall(dso, "select", false);
      if (this.dataList.lstBizCenter2.length > 0) {
        this.tab02.P_TAC_ABPL_PK = this.dataList.lstBizCenter2[0]["PK"];        
      }    
     // this.onChangeField("lstBizCenter1");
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
        this.tab01.P_TLG_IN_STORAGE_PK = this.dataList.lstStorage1[0]["PK"];        
      }    
      //this.$refs.grdDetail01.reRender(); 
    },
    async getListCodes() {
      // let lstCommoncode = await this._getCommonCode2( ['CODC0010','LGCM0210','CS0002','CS0001','CS0004','CS0005' ],  this.user.TCO_COMPANY_PK  );
      // this.dataList.lstPartnerType01 = lstCommoncode[0];     
      // this.dataList.lstPartnerType01.unshift({ CODE: "", NAME: "All" });          
    },
    /*NOTE: */
    onPopup(obj){    
      this.objClick = obj;
      switch(obj){        
        case 'CUSTOMER01': 
        case 'CUSTOMER02':          
          this.$refs.delitoDialog.dialogIsShow = true;
          break;
        case 'ITEM':      
          if (!this._hasValue(this.tab01.P_CONSIGNOR_PK))
           {
             this.showNotification("danger", this.$t("pls_choose_consignor_first"), "");
             return;
           }
           this.$refs.refPartnerItemDialog.dataGrid1 = [];
           this.$refs.refPartnerItemDialog.dataGrid2 = [];
           this.$refs.refPartnerItemDialog.P_TCO_BUSPARTNER_PK = this.tab01.P_CONSIGNOR_PK;
           this.$refs.refPartnerItemDialog.dialogIsShow = true;
        break;   
        case 'ITEM2':      
          if (!this._hasValue(this.tab02.P_CONSIGNOR_PK))
           {
             this.showNotification("danger", this.$t("pls_choose_consignor_first"), "");
             return;
           }
           this.$refs.refPartnerItemDialog.dataGrid1 = [];
           this.$refs.refPartnerItemDialog.dataGrid2 = [];
           this.$refs.refPartnerItemDialog.P_TCO_BUSPARTNER_PK = this.tab02.P_CONSIGNOR_PK;
           this.$refs.refPartnerItemDialog.dialogIsShow = true;
        break;        
      }
    },
    callBackData(item) {      
      if(item){    
        if (this.objClick == 'CUSTOMER01')
        {
          this.tab01.P_CONSIGNOR_PK = item.PK;
          this.tab01.P_CONSIGNOR = item.PARTNER_ID+" - "+item.PARTNER_NAME;                           
        }  
        else if (this.objClick == 'CUSTOMER02')
        {
          this.tab02.P_CONSIGNOR_PK = item.PK;
          this.tab02.P_CONSIGNOR = item.PARTNER_ID+" - "+item.PARTNER_NAME;                           
        }       
      }
    },

     callBackPartnerItem(objData) {
      if (objData) {
        let item_pk = '';
        let item_code = '';
        for(let i = objData.length -1 ; i >= 0; i--  )
        {           
           item_pk += objData[i].TLG_IT_ITEM_PK + ',';
           item_code += objData[i].ITEM_CODE + ',';           
        }  
        if (this.objClick == 'ITEM')
        {
          this.tab01.P_ITEM_PK =  item_pk;     
          this.tab01.P_ITEM =  item_code;
        }
        else if (this.objClick == 'ITEM2')
        {
          this.tab02.P_ITEM_PK =  item_pk;     
          this.tab02.P_ITEM =  item_code;
        }

      }
    },

    onClearData(obj)
    {    
      switch (obj){
        case 'CUSTOMER01':
          this.tab01.P_CONSIGNOR = "";
          this.tab01.P_CONSIGNOR_PK = "";        
        break;
        case 'CUSTOMER02':
          this.tab02.P_CONSIGNOR = "";
          this.tab02.P_CONSIGNOR_PK = "";        
        break;
        case 'ITEM':
          this.tab01.P_ITEM = "";
          this.tab01.P_ITEM_PK = "";        
        break;
        case 'ITEM2':
          this.tab02.P_ITEM = "";
          this.tab02.P_ITEM_PK = "";        
        break;
      }  
       
    },

    async onReport1() {
       if (!this._hasValue(this.tab01.P_CONSIGNOR_PK))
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
                          this.tab01.P_TCO_COMPANY_PK,
                          this.tab01.P_TAC_ABPL_PK,                      
                          this.tab01.P_CONSIGNOR,
                          this.tab01.P_CONSIGNOR_PK,
                          this.tab01.P_RO_NO,
                          this.tab01.P_STOCK_DATE_FROM,
                          this.tab01.P_STOCK_DATE_TO,                          
                          this.tab01.P_ITEM,
                          this.tab01.P_ITEM_PK,                                                  
                          this.tab01.P_MANU_DATE_FROM,
                          this.tab01.P_MANU_DATE_TO,
                          this.tab01.P_EXP_DATE_FROM,
                          this.tab01.P_EXP_DATE_TO,
                          this.tab01.P_REFERENCE
        ];
        let report_no = "01";
        let report_path = "";
        let report_name = "";
        let report_name_ext = "pdf";                  
        let excel = [];


        switch(report_no) { 
          case "01": {
            report_path = "report/CS/80/rpt_CS80151_01.xlsx"; 
            report_name = "rpt_CS80151_01." + report_name_ext; 
            excel = [
              //sheet1 
              {
                sheet: 1,               
                insertRange: [
                  { range: "A1:O3", proc: "CW_RPT_BUSPLACE_INFO", params: [this.tab01.P_TAC_ABPL_PK] ,imageColumns: ["COM_PIC"] },//header
                  { range: "A6:O7", proc: "CW_RPT_CS80151_1_1_NOCACHE", params: [...p_param]  },//master
                ],
                insertRows: [
                  {                      
                    startRow: 9, proc: "CW_RPT_CS80151_1_2_NOCACHE", params: [...p_param], stringColumns: [ "ITEM_CODE","ITEM_NAME"], subStyle: { font : {   bold: true, }, fill: {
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
       if (!this._hasValue(this.tab02.P_CONSIGNOR_PK))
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
                          this.tab02.P_TCO_COMPANY_PK,
                          this.tab02.P_TAC_ABPL_PK,                      
                          this.tab02.P_CONSIGNOR,
                          this.tab02.P_CONSIGNOR_PK,
                          this.tab02.P_RO_NO,
                          this.tab02.P_STOCK_DATE_FROM,
                          this.tab02.P_STOCK_DATE_TO,                          
                          this.tab02.P_ITEM,
                          this.tab02.P_ITEM_PK,                                                  
                          this.tab02.P_MANU_DATE_FROM,
                          this.tab02.P_MANU_DATE_TO,
                          this.tab02.P_EXP_DATE_FROM,
                          this.tab02.P_EXP_DATE_TO,
                          this.tab02.P_REFERENCE
        ];
        let report_no = "01";
        let report_path = "";
        let report_name = "";
        let report_name_ext = "pdf";                  
        let excel = [];


        switch(report_no) { 
          case "01": {
            report_path = "report/CS/80/rpt_CS80151_01.xlsx"; 
            report_name = "rpt_CS80151_01." + report_name_ext; 
            excel = [
              //sheet1 
              {
                sheet: 1,               
                insertRange: [
                  { range: "A1:O3", proc: "CW_RPT_BUSPLACE_INFO", params: [this.tab02.P_TAC_ABPL_PK]  },//header
                  { range: "A6:O7", proc: "CW_RPT_CS80151_2_1_NOCACHE", params: [...p_param]  },//master
                ],
                insertRows: [
                  {                      
                    startRow: 9, proc: "CW_RPT_CS80151_2_2_NOCACHE", params: [...p_param], stringColumns: [ "ITEM_CODE","ITEM_NAME"], subStyle: { font : {   bold: true, }, fill: {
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
