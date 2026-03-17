<template>
<v-container fluid class="px-0 pt-0" v-resize="onResize">  
 <BaseTabs>
    <BaseTab :name="$t('tab_01')">
              <v-row align="center" justify="space-between" no-gutters>               
                <v-col md="12">                 
                  <v-card class="pa-2 py-0 rounded" outlined tile>
                     <v-row class="pt-1" align="center" justify="space-between" >
                        <v-col md="2" class="pt-2">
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
                        <v-col md="2" class="pt-2">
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
                        <v-col md="2" class="pt-2">
                          <v-select
                              v-model="modelSearch1.P_TLG_IN_STORAGE_PK"
                              :label="$t('storage')"
                              :items="dataList.lstStorage1"
                              item-value="PK"
                              item-text="TEXT"
                              dense
                              hide-details
                          />
                        </v-col>
                        <v-col md="2" class="pt-2">
                          <v-text-field
                            v-model="modelSearch1.P_LOCATION"
                            :label="$t('location')"                   
                            clearable
                            dense
                            hide-details
                            @keypress.enter="onClickButton('btnSearch')" 
                          />
                        </v-col>   
                        <v-col md="1"  class="pt-2">
                              <date-picker
                                      :inputValue="modelSearch1.P_STOCK_DATE"
                                      :label="$t('stock_date')"
                                      @returnValue="modelSearch1.P_STOCK_DATE = $event"      
                                      placeholder=" "
                              ></date-picker>                                               
                        </v-col>                                           
                        <v-col md="3" class="pt-0" align="right" justify="space-between">  
                          <v-row justify="end" class="mr-1">
                            <BaseButton icon_type="search" :btn_text="$t('search')" :disabled="isProcessing" @onclick="onClickButton('btnSearch')"/>
                            <BaseButton icon_type="print" :btn_text="$t('print')" :disabled="isProcessing"  @onclick="onReport"  />
                            <BaseButton icon_type="print" :btn_text="$t('print_pallet')" :disabled="isProcessing"  @onclick="onPrintPallet"  />
                          </v-row>                                         
                        </v-col>                                          
                      </v-row>
                     <v-row class="pt-1" align="center" justify="space-between" >                        
                       <v-col md="2" class="pt-0">
                          <v-text-field
                            v-model="modelSearch1.P_CONSIGNOR"
                            :label="$t('consignor')"                   
                            :readonly="_hasValue(modelSearch1.P_CONSIGNOR_PK)"
                            dense
                            hide-details
                            @keypress.enter="onClickButton('btnSearch')" 
                            >
                             <template v-slot:append>
                                <BaseButton icon_type="reset" onlyIcon @onclick="onClearData('CUSTOMER01')" />           
                                <BaseButton icon_type="find" onlyIcon @onclick="onPopup('CUSTOMER01')" />
                            </template>
                           </v-text-field>
                        </v-col>    
                        <v-col md="2" class="pt-0">
                          <BaseSelect
                            :label="$t('partner_type')"
                            v-model="modelSearch1.P_PARTNER_TYPE"
                            :lstData="dataList.lstPartnerType"
                            item-text="NAME"
                            item-value="CODE"
                            :readonly="_hasValue(modelSearch1.P_CONSIGNOR_PK)"
                          />            
                        </v-col>                      
                        <v-col md="2" class="pt-0">
                          <v-text-field
                            v-model="modelSearch1.P_RO_NO"
                            :label="$t('ro_no')"                   
                            clearable
                            dense
                            hide-details
                            @keypress.enter="onClickButton('btnSearch')" 
                          />
                        </v-col>                         
                        <v-col md="1" class="pt-0">
                          <v-text-field
                            v-model="modelSearch1.P_ITEM_SEARCH"
                            :label="$t('item')"                   
                            clearable
                            dense
                            hide-details
                            @keypress.enter="onClickButton('btnSearch')" 
                          />
                        </v-col> 
                        <v-col md="1" class="pt-0">
                          <v-text-field
                            v-model="modelSearch1.P_LOT_NO"
                            :label="$t('lot_no')"                   
                            clearable
                            dense
                            hide-details
                            @keypress.enter="onClickButton('btnSearch')" 
                          />
                        </v-col>                         
                        <v-col md="1"  class="pt-0">
                            <date-picker
                                      :inputValue="modelSearch1.P_EXP_DATE_FROM"
                                      :label="$t('expired_date_from')"
                                      @returnValue="modelSearch1.P_EXP_DATE_FROM = $event"
                                      :isClearable="true"
                                      :defaultType="''"
                                      placeholder=" "
                              ></date-picker>                                                          
                        </v-col>  
                        <v-col md="1"  class="pt-0">
                            <date-picker
                                      :inputValue="modelSearch1.P_EXP_DATE_TO"
                                      :label="$t('expired_date_to')"
                                      @returnValue="modelSearch1.P_EXP_DATE_TO = $event"
                                      :isClearable="true"
                                      :defaultType="''"
                                      placeholder=" "
                              ></date-picker>                                                          
                        </v-col>  
                        <v-col md="2" class="pt-2"  align="center">
                          <i style="color:red; ">{{$t('rows')}} : {{this.returnRows}}  </i>    
                        </v-col>                                                             
                     </v-row>                                                
                  </v-card>
                 
                </v-col>
              </v-row>              
              <v-row align="center" justify="space-between" class="pa-2">
                <v-col cols="12" class="pt-0">
                  <DataGridView
                    column-resizing-mode="widget"
                    ref="grdDetail01"                   
                    sel_procedure="CW_SEL_CS80020v2_1_NOCACHE"
                    upd_procedure=""
                    @setDataSource="onAfterLoad"
                    select_mode="MultipleHideBox"
                    :auto_load="false"
                    :max_height="grdHeight"
                    @onRowPrepared="onRowPrepared"
                    @cellClick="OncellClickGrid"
                    :filter_paras="[
                          this.modelSearch1.P_TCO_COMPANY_PK,
                          this.modelSearch1.P_TAC_ABPL_PK,
                          this.modelSearch1.P_TLG_IN_STORAGE_PK,
                          this.modelSearch1.P_LOCATION,
                          this.modelSearch1.P_CONSIGNOR,
                          this.modelSearch1.P_CONSIGNOR_PK,
                          this.modelSearch1.P_RO_NO,
                          this.modelSearch1.P_ITEM_SEARCH,
                          this.modelSearch1.P_LOT_NO,
                          this.modelSearch1.P_STOCK_DATE,
                          this.modelSearch1.P_EXP_DATE_FR,
                          this.modelSearch1.P_EXP_DATE_TO,
                          this.modelSearch1.P_PARTNER_TYPE   
                      ]"                   
                    :update_paras="[ 
                      'PK'                       
                      ]"
                  :header="[  
                    {dataField: 'SEQ',caption: this.$t('seq'), allowEditing: false, formatFloat:'0' }, 
                    {dataField: 'BIZ_CENTER',caption: this.$t('biz_center'), allowEditing: false },                                              
                    {dataField: 'STRG_NAME',caption: this.$t('storage_name'), allowEditing: false },   
                    {dataField: 'LOCATION_NAME',caption: this.$t('location_name'), allowEditing: false, fixed: true },  
                    {dataField: 'PARTNER_NAME',caption: this.$t('partner_name'), allowEditing: false },  
                    {dataField: 'RO_NO',caption: this.$t('ro_no'), allowEditing: false },  
                    {dataField: 'PALLET_NO',caption: this.$t('pallet_no'), allowEditing: false },
                    {dataField: 'CATEROGY',caption: this.$t('category'), allowEditing: false },
                    {dataField: 'ITEM_CODE',caption: this.$t('item_code'), allowEditing: false },
                    {dataField: 'ITEM_NAME',caption: this.$t('item_name'), allowEditing: false },
                    {dataField: 'UOM',caption: this.$t('unit'), allowEditing: false },
                    {dataField: 'W_COUNT',caption: this.$t('w_count'), allowEditing: false, formatFloat:  this.cwCommonParam.CW_F_NUM1 },
                    {dataField: 'P_COUNT',caption: this.$t('count'), allowEditing: false, formatFloat:  this.cwCommonParam.CW_F_NUM2 },
                    {dataField: 'QTY',caption: this.$t('qty_kg'), allowEditing: false, formatFloat:  this.cwCommonParam.CW_F_NUM3 },
                    {dataField: 'LOT_NO',caption: this.$t('lot_no'), allowEditing: false }, 
                    {dataField: 'EXPIRE_DATE2',caption: this.$t('expire_date'), allowEditing: false }, 
                    {dataField: 'MANUFACT_DATE2',caption: this.$t('manu_date'), allowEditing: false}                                                                      
                  ]"                        
                  />
                </v-col>
              </v-row>
    </BaseTab>
    <BaseTab :name="$t('tab_02')">
              <v-row align="center" justify="space-between" no-gutters>               
                <v-col md="12">                 
                  <v-card class="pa-2 py-0 rounded" outlined tile>
                     <v-row class="pt-1" align="center" justify="space-between" >
                        <v-col md="2" class="pt-2">
                          <v-select
                              v-model="modelSearch2.P_TCO_COMPANY_PK"
                              :label="$t('company')"
                              :items="dataList.lstCompany2"
                              item-value="PK"
                              item-text="TEXT"
                              @change="onChangeField('lstCompany2')"
                              dense
                              
                              hide-details
                          />
                        </v-col>
                        <v-col md="2" class="pt-2">
                          <v-select
                              v-model="modelSearch2.P_TAC_ABPL_PK"
                              :label="$t('biz_center')"
                              :items="dataList.lstBizCenter2"
                              item-value="PK"
                              item-text="TEXT"
                              @change="onChangeField('lstBizCenter2')"
                              dense
                              hide-details
                          />
                        </v-col>
                        <v-col md="2" class="pt-2">
                          <v-select
                              v-model="modelSearch2.P_TLG_IN_STORAGE_PK"
                              :label="$t('storage')"
                              :items="dataList.lstStorage2"
                              item-value="PK"
                              item-text="TEXT"
                              dense
                              hide-details
                          />
                        </v-col>
                        <v-col md="2" class="pt-2">
                          <v-text-field
                            v-model="modelSearch2.P_LOCATION"
                            :label="$t('location')"                   
                            clearable
                            dense
                            hide-details
                          />
                        </v-col>   
                        <v-col md="1"  class="pt-2">
                          <BaseDatePicker
                            :label="$t('stock_date_from')"
                            v-model="modelSearch2.P_STOCK_DATE_FROM"
                            start
                          />                                                                       
                        </v-col>   
                        <v-col md="1"  class="pt-2">
                          <BaseDatePicker
                            :label="$t('stock_date_to')"
                            v-model="modelSearch2.P_STOCK_DATE_TO"
                            default
                          />                                                                       
                        </v-col>                                           
                        <v-col md="2" class="pt-0" align="right" justify="space-between">  
                          <v-row justify="end" class="mr-1">
                            <BaseButton icon_type="search" :btn_text="$t('search')" :disabled="isSearch2" @onclick="onClickButton('btnSearch2')"  />
                            <BaseButton icon_type="print" :btn_text="$t('print')" :disabled="isProcessing"  @onclick="onReport2" v-show="true" />                            
                          </v-row>                                         
                        </v-col>                                          
                      </v-row>
                     <v-row class="pt-1" align="center" justify="space-between" >                        
                       <v-col md="2" class="pt-0">
                          <v-text-field
                            v-model="modelSearch2.P_CONSIGNOR"
                            :label="$t('consignor')"                   
                            :readonly="_hasValue(modelSearch2.P_CONSIGNOR_PK)"
                            dense
                            hide-details
                            >
                             <template v-slot:append>
                                <BaseButton icon_type="reset" onlyIcon @onclick="onClearData('CUSTOMER02')" />           
                                <BaseButton icon_type="find" onlyIcon @onclick="onPopup('CUSTOMER02')" />
                            </template>
                           </v-text-field>
                        </v-col>      
                        <v-col md="2" class="pt-0">
                          <BaseSelect
                            :label="$t('partner_type')"
                            v-model="modelSearch2.P_PARTNER_TYPE"
                            :lstData="dataList.lstPartnerType"
                            item-text="NAME"
                            item-value="CODE"
                            :readonly="_hasValue(modelSearch2.P_CONSIGNOR_PK)"
                          />            
                        </v-col>                      
                        <v-col md="2" class="pt-0">
                          <v-text-field
                            v-model="modelSearch2.P_RO_NO"
                            :label="$t('ro_no')"                   
                            clearable
                            dense
                            hide-details
                          />
                        </v-col>                         
                        <v-col md="1" class="pt-0">
                          <v-text-field
                            v-model="modelSearch2.P_ITEM_SEARCH"
                            :label="$t('item')"                   
                            clearable
                            dense
                            hide-details
                          />
                        </v-col> 
                        <v-col md="1" class="pt-0">
                          <v-text-field
                            v-model="modelSearch2.P_LOT_NO"
                            :label="$t('lot_no')"                   
                            clearable
                            dense
                            hide-details
                          />
                        </v-col>                         
                        <v-col md="1"  class="pt-0">
                            <date-picker
                                      :inputValue="modelSearch2.P_EXP_DATE_FROM"
                                      :label="$t('expired_date_from')"
                                      @returnValue="modelSearch2.P_EXP_DATE_FROM = $event"
                                      :isClearable="true"
                                      :defaultType="''"
                                      placeholder=" "
                              ></date-picker>                                                          
                        </v-col>  
                        <v-col md="1"  class="pt-0">
                            <date-picker
                                      :inputValue="modelSearch2.P_EXP_DATE_TO"
                                      :label="$t('expired_date_to')"
                                      @returnValue="modelSearch2.P_EXP_DATE_TO = $event"
                                      :isClearable="true"
                                      :defaultType="''"
                                      placeholder=" "
                              ></date-picker>                                                          
                        </v-col>  
                        <v-col md="2" class="pt-2"  align="center">
                          <i style="color:red; ">{{$t('rows')}} : {{this.returnRows2}}  </i>    
                        </v-col>                                                             
                     </v-row>                                                
                  </v-card>
                 
                </v-col>
              </v-row>              
              <v-row align="center" justify="space-between" class="pa-2">
                <v-col cols="12" class="pt-0">
                  <DataGridView
                    column-resizing-mode="widget"
                    ref="grdDetail02"                   
                    sel_procedure="CW_SEL_CS80020v2_2_NOCACHE"
                    upd_procedure=""
                    @setDataSource="onAfterLoad2"
                    select_mode="MultipleHideBox"
                    :auto_load="false"
                    :max_height="grdHeight"
                    @onRowPrepared="onRowPrepared2"
                    @cellClick="OncellClickGrid"
                    :filter_paras="[
                          this.modelSearch2.P_TCO_COMPANY_PK,
                          this.modelSearch2.P_TAC_ABPL_PK,
                          this.modelSearch2.P_TLG_IN_STORAGE_PK,
                          this.modelSearch2.P_LOCATION,
                          this.modelSearch2.P_CONSIGNOR,
                          this.modelSearch2.P_CONSIGNOR_PK,
                          this.modelSearch2.P_RO_NO,
                          this.modelSearch2.P_ITEM_SEARCH,
                          this.modelSearch2.P_LOT_NO,
                          this.modelSearch2.P_STOCK_DATE_FROM,
                          this.modelSearch2.P_STOCK_DATE_TO,
                          this.modelSearch2.P_EXP_DATE_FR,
                          this.modelSearch2.P_EXP_DATE_TO,
                          this.modelSearch2.P_PARTNER_TYPE  
                      ]"                   
                    :update_paras="[ 
                      'PK'                       
                      ]"
                  :header="[  
                    {dataField: 'TR_DATE',caption: this.$t('stock_date'), allowEditing: false, dataType: 'date' }, 
                    {dataField: 'SEQ',caption: this.$t('seq'), allowEditing: false, formatFloat:'0' }, 
                    {dataField: 'BIZ_CENTER',caption: this.$t('biz_center'), allowEditing: false },                                              
                    {dataField: 'STRG_NAME',caption: this.$t('storage_name'), allowEditing: false },   
                    {dataField: 'LOCATION_NAME',caption: this.$t('location_name'), allowEditing: false, fixed: true },  
                    {dataField: 'PARTNER_NAME',caption: this.$t('partner_name'), allowEditing: false },  
                    {dataField: 'RO_NO',caption: this.$t('ro_no'), allowEditing: false },  
                    {dataField: 'PALLET_NO',caption: this.$t('pallet_no'), allowEditing: false },
                    {dataField: 'CATEROGY',caption: this.$t('category'), allowEditing: false },
                    {dataField: 'ITEM_CODE',caption: this.$t('item_code'), allowEditing: false },
                    {dataField: 'ITEM_NAME',caption: this.$t('item_name'), allowEditing: false },
                    {dataField: 'UOM',caption: this.$t('unit'), allowEditing: false },
                    {dataField: 'W_COUNT',caption: this.$t('w_count'), allowEditing: false, formatFloat:  this.cwCommonParam.CW_F_NUM1 },
                    {dataField: 'P_COUNT',caption: this.$t('count'), allowEditing: false, formatFloat:  this.cwCommonParam.CW_F_NUM2 },
                    {dataField: 'QTY',caption: this.$t('qty_kg'), allowEditing: false, formatFloat:  this.cwCommonParam.CW_F_NUM3 },
                    {dataField: 'LOT_NO',caption: this.$t('lot_no'), allowEditing: false }, 
                    {dataField: 'EXPIRE_DATE2',caption: this.$t('expire_date'), allowEditing: false }, 
                    {dataField: 'MANUFACT_DATE2',caption: this.$t('manu_date'), allowEditing: false }                                                                      
                  ]"                        
                  />
                </v-col>
              </v-row>
    </BaseTab>
 
 </BaseTabs>    
 <partner-dialog ref="delitoDialog" @callBackData="callBackData" />
 <GwLoading :visible="showLoading" />          
</v-container>    
</template>

<script>

import DateControlPicker from '@/components/control/DateControl';
import DatePicker from "@/components/control/DatePicker";
import PartnerDialog from '@/components/dialog/CWPartnerDialog';

export default {
  layout: "default",
  middleware: "user",

  components: {
    "date-picker": DatePicker,
    'date-control': DateControlPicker,
    PartnerDialog
  },
  data: () => ({
    showLoading: false,
    isSearch2: false,
    dataList: {
      lstCompany1: [],
      lstBizCenter1: [],
      lstStorage1: [],  

      lstCompany2: [],
      lstBizCenter2: [],
      lstStorage2: [],  
      lstPartnerType: [] 
    },
    selectedTab: "1",
    CustomerType: "",
    returnRows: 0, 
    returnRows2: 0,  
    modelSearch1:{
      P_TCO_COMPANY_PK: "",
      P_TAC_ABPL_PK: "",
      P_TLG_IN_STORAGE_PK: "",
      P_LOCATION: "",      
      P_CONSIGNOR: "",
      P_CONSIGNOR_PK: "",
      P_RO_NO: "",
      P_ITEM_SEARCH: "",
      P_LOT_NO: "",
      P_STOCK_DATE: "",
      P_EXP_DATE_FR: "",
      P_EXP_DATE_TO: "", 
      P_PARTNER_TYPE: ""     
    },
    modelSearch2:{
      P_TCO_COMPANY_PK: "",
      P_TAC_ABPL_PK: "",
      P_TLG_IN_STORAGE_PK: "",
      P_LOCATION: "",      
      P_CONSIGNOR: "",
      P_CONSIGNOR_PK: "",
      P_RO_NO: "",
      P_ITEM_SEARCH: "",
      P_LOT_NO: "",
      P_STOCK_DATE_FROM: "",
      P_STOCK_DATE_TO: "",
      P_EXP_DATE_FR: "",
      P_EXP_DATE_TO: "",    
      P_PARTNER_TYPE: ""  
    },
  
    grdHeight: 650,
    objClick: "",
    
    cellDblClickGrdDetail: {}
  }),
  created() {
    /*TODO: */   
    this.SYS_SEL_LIST_COMPANY([this.user.PK]); 
    this.getPartnerTypeList();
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
      return this.windowHeight - 350;
    },
    cwCommonParam() {
      return {...this.$store.getters["auth/cwCommonParam"]}
    }
  },
  methods: {
     async getPartnerTypeList() {
      this.dataList.lstPartnerType = await this._getCommonCodePar('CODC0010', '1');
      this.dataList.lstPartnerType.unshift({CODE: '', NAME: this.$t('all')});
    },
    onAfterLoad()
    {
      this.returnRows = this.$refs.grdDetail01.getDataSource().length;
      this.showLoading = false;
    },
    onAfterLoad2()
    {
      this.isSearch2 = false;
      this.returnRows2 = this.$refs.grdDetail02.getDataSource().length;
      this.showLoading = false;
    },
    onRowPrepared(e) {      
      if(e.rowType === "data") {
        if(e.data.ORDERS === 0  && e.data.ISTOTAL === 1 )
        {
          e.rowElement.style.fontWeight = "bold"
          e.rowElement.style.background = "#FFE599"; // "#FFFF00";// "#0DEBF4";
        }
        else if(e.data.ISTOTAL === 0 && e.data.ORDERS ===1 ) 
        {
          e.rowElement.style.fontWeight = "bold"
          e.rowElement.style.background = "#FFF2CC"; //"#FFECD9";
        }
      }
    },
    onRowPrepared2(e) {      
      if(e.rowType === "data") {
        if(e.data.ISTOTAL === 1 )
        {
          e.rowElement.style.fontWeight = "bold"
          e.rowElement.style.background = "#FFE599"; // "#FFFF00";// "#0DEBF4";
        }
        // else if(e.data.ISTOTAL === 0 && e.data.ORDERS ===1 ) 
        // {
        //   e.rowElement.style.fontWeight = "bold"
        //   e.rowElement.style.background = "#FFF2CC"; //"#FFECD9";
        // }
      }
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
        case "btnSearch":
          //  if (this._hasValue(this.modelSearch1.P_CONSIGNOR_PK))
          //  {
              this.showLoading = true;
             this.$refs.grdDetail01.loadData();        
          //  }           
          break; 
         case "btnSearch2":
           if (this._hasValue(this.modelSearch2.P_CONSIGNOR_PK))
           {
             this.showLoading = true;
             this.isSearch2 = true;
             this.$refs.grdDetail02.loadData();        
           }          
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
            this.modelSearch1.P_TCO_COMPANY_PK
          ]);
          break; 
        case "lstCompany2":
          this.LG_SEL_WMS_BIZ2([
            this.modelSearch2.P_TCO_COMPANY_PK
          ]);
          break;   
        case "lstBizCenter1":
          this.LG_GET_STORAGE_COMM2([
            this.modelSearch1.P_TCO_COMPANY_PK, this.modelSearch1.P_TAC_ABPL_PK
          ]);
          break;  
        case "lstBizCenter2":
          this.LG_GET_STORAGE_COMM22([
            this.modelSearch2.P_TCO_COMPANY_PK, this.modelSearch1.P_TAC_ABPL_PK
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
      this.dataList.lstCompany2 = [...this.dataList.lstCompany1];
      if (this.dataList.lstCompany1.length > 0) {
        this.modelSearch1.P_TCO_COMPANY_PK = this.dataList.lstCompany1[0]["PK"];     
        this.modelSearch2.P_TCO_COMPANY_PK = this.dataList.lstCompany1[0]["PK"];        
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
        this.modelSearch1.P_TAC_ABPL_PK = this.dataList.lstBizCenter1[0]["PK"];        
      }    
      this.onChangeField("lstBizCenter1");
    },
    async LG_SEL_WMS_BIZ2(_param) {
      const dso = {
        type: "list",
        selpro: "LG_SEL_WMS_BIZ",
        para: _param,
      };
      this.dataList.lstBizCenter2 = await this._dsoCall(dso, "select", false);
      //this.dataList.lstBizCenter2.unshift({ PK: "", TEXT: "All" });
      if (this.dataList.lstBizCenter2.length > 0) {
        this.modelSearch2.P_TAC_ABPL_PK = this.dataList.lstBizCenter2[0]["PK"];        
      }    
      this.onChangeField("lstBizCenter2");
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
    async LG_GET_STORAGE_COMM22(_param) {
      const dso = {
        type: "list",
        selpro: "LG_GET_STORAGE_COMM2",
        para: _param,
      };
      this.dataList.lstStorage2 = await this._dsoCall(dso, "select", false);
      this.dataList.lstStorage2.unshift({ PK: "", TEXT: "All" });
      if (this.dataList.lstStorage2.length > 0) {
        this.modelSearch2.P_TLG_IN_STORAGE_PK = this.dataList.lstStorage2[0]["PK"];        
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
      }
    },
    callBackData(item) {      
      if(item){    
        if (this.objClick == 'CUSTOMER01')
        {
          this.modelSearch1.P_CONSIGNOR_PK = item.PK;
          this.modelSearch1.P_CONSIGNOR = item.PARTNER_ID+" - "+item.PARTNER_NAME;    
          this.modelSearch1.P_PARTNER_TYPE = item.PARTNER_TYPE;                       
        }   
         else if (this.objClick == 'CUSTOMER02')
        {
          this.modelSearch2.P_CONSIGNOR_PK = item.PK;
          this.modelSearch2.P_CONSIGNOR = item.PARTNER_ID+" - "+item.PARTNER_NAME;                           
          this.modelSearch2.P_PARTNER_TYPE = item.PARTNER_TYPE;
        }       
      }
    },
    OncellClickGrid(e) {
      console.log(e);
      this.txtMasterPK = e.data.TLG_WMS_STOCK_D_PK;
      this.txtPalletNo = e.data.PALLET_NO;
      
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

     async onReport() {
       if (!this._hasValue(this.modelSearch1.P_CONSIGNOR_PK))
       {
        /* this.showNotification(
              "danger",
              this.$t("please_select_one_consignor"),
              "",
              4000
            );
         return;*/
       }
        let p_param = [
          this.modelSearch1.P_TCO_COMPANY_PK,
                          this.modelSearch1.P_TAC_ABPL_PK,
                          this.modelSearch1.P_TLG_IN_STORAGE_PK,
                          this.modelSearch1.P_LOCATION,
                          this.modelSearch1.P_CONSIGNOR,
                          this.modelSearch1.P_CONSIGNOR_PK,
                          this.modelSearch1.P_RO_NO,
                          this.modelSearch1.P_ITEM_SEARCH,
                          this.modelSearch1.P_LOT_NO,
                          this.modelSearch1.P_STOCK_DATE,
                          this.modelSearch1.P_EXP_DATE_FR,
                          this.modelSearch1.P_EXP_DATE_TO, 
                          this.modelSearch1.P_PARTNER_TYPE  
        ];
        let report_no = "01";
        let report_path = "";
        let report_name = "";  
        let report_name_ext = "pdf";         
        let excel = [];


        switch(report_no) { 
          case "01": {
            report_path = "report/CS/80/rpt_CS80020_01.xlsx"; 
            report_name = "rpt_CS80020_01." + report_name_ext ; 


            excel = [
              //sheet1
              {
                sheet: 1,               
                insertRange: [
                  { range: "A1:K3", proc: "CW_RPT_BUSPLACE_INFO", params: [this.modelSearch1.P_TAC_ABPL_PK]  },//header
                  { range: "A6:K6", proc: "CW_RPT_CS80020_01_1_NOCACHE", params: [...p_param]  },//master
                ],
                insertRows: [
                  {                      
                    startRow: 9, proc: "CW_RPT_CS80020v2_01_2_NOCACHE", params: [...p_param], stringColumns: [ "ITEM_CODE","ITEM_NAME"],subStyle: { font : {   bold: true   } }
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
      async onPrintPallet() {
      const dso = {
        type: "process",
        updpro: "CW_PRO_CS40080_1_NOCACHE",
        para: [this.txtMasterPK,this.txtPalletNo],
      };
      const result = await this._dsoCall(dso, "process", false);
      if (result != undefined) {
        this.showNotification("success","Information",this.$t("success"));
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
          this.modelSearch2.P_TCO_COMPANY_PK,
                          this.modelSearch2.P_TAC_ABPL_PK,
                          this.modelSearch2.P_TLG_IN_STORAGE_PK,
                          this.modelSearch2.P_LOCATION,
                          this.modelSearch2.P_CONSIGNOR,
                          this.modelSearch2.P_CONSIGNOR_PK,
                          this.modelSearch2.P_RO_NO,
                          this.modelSearch2.P_ITEM_SEARCH,
                          this.modelSearch2.P_LOT_NO,
                          this.modelSearch2.P_STOCK_DATE_FROM,
                          this.modelSearch2.P_STOCK_DATE_TO,
                          this.modelSearch2.P_EXP_DATE_FR,
                          this.modelSearch2.P_EXP_DATE_TO,
                          this.modelSearch2.P_PARTNER_TYPE 
        ];
        let report_no = "01";
        let report_path = "";
        let report_name = "";  
        let report_name_ext = "xlsx";         
        let excel = [];


        switch(report_no) { 
          case "01": {
            report_path = "report/CS/80/rpt_CS80020_02.xlsx"; 
            report_name = "rpt_CS80020_02." + report_name_ext ; 


            excel = [
              //sheet1
              {
                sheet: 1,               
                insertRange: [
                  { range: "A1:K3", proc: "CW_RPT_BUSPLACE_INFO", params: [this.modelSearch2.P_TAC_ABPL_PK]  },//header
                  { range: "A6:K6", proc: "CW_RPT_CS80020_02_1_NOCACHE", params: [...p_param]  },//master
                ],
                insertRows: [
                  {                      
                    startRow: 9, proc: "CW_RPT_CS80020v2_02_2_NOCACHE", params: [...p_param], stringColumns: [ "ITEM_CODE","ITEM_NAME"], subStyle: { font : {   bold: true   } , fill: {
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
