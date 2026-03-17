<template>
  <v-container fluid class="px-0 pt-0" v-resize="onResize">
    <v-dialog id="history" max-width="1500" v-model="dialogIsShow"> 
      <v-card>
      <v-card-title class="headline primary-gradient white--text py-2">{{ $t('history') }}
         <v-spacer></v-spacer>
         <v-icon dark @click="dialogIsShow = false">mdi-close-thick</v-icon>
      </v-card-title>
        <v-card-text class="pa-0">
          <v-container>   
            <v-row no-gutters>     
              <v-col md="12" class="pa-1">       
                <v-row no-gutters>
                  <v-col md="12">
                    <v-card class="pa-2 pt-0" v-show="selectedTab === '1'">
                      <v-row align="center" justify="space-between" no-gutters>               
                        <v-col md="12">
                          <v-card class="pa-2 py-0 rounded" outlined tile>
                            <v-row align="center" justify="space-between" >
                                <v-col md="3" class="pt-3">
                                  <v-select
                                      v-model="modelSearch.P_TCO_COMPANY_PK"
                                      :label="$t('company')"
                                      :items="dataList.lstCompany1"
                                      item-value="PK"
                                      item-text="TEXT"
                                      @change="onChangeField('lstCompany1')"
                                      dense
                                      cache-items
                                      hide-details
                                  />
                                </v-col>
                                <v-col md="3" class="pt-3">
                                  <v-select
                                      v-model="modelSearch.P_TCO_BUSPLACE_PK"
                                      :label="$t('Biz_Center')"
                                      :items="dataList.lstBizCenter1"
                                      item-value="PK"
                                      item-text="TEXT"
                                      dense
                                      cache-items
                                      hide-details
                                  />
                                </v-col>
                                <v-col md="3" class="pt-3">
                                          <v-text-field
                                            :label="$t('Consignor')"
                                            v-model="modelSearch.consignor_name"                                   
                                            readonly
                                            dense
                                            hide-details
                                            @keypress.enter="onClickButton('btnSearch')" 
                                          >                                   
                                          </v-text-field>
                                </v-col>                                
                              
                                
                                
                                <v-col md="2"  class="pt-3">
                                  <v-select
                                      v-model="modelSearch.P_LOCK_YN"
                                      :label="$t('LOCK_YN')"
                                      :items="dataList.lstLockYN"
                                      item-value="PK"
                                      item-text="TEXT"
                                      dense
                                      cache-items
                                      hide-details
                                  />
                                </v-col>                                                          
                                <v-col md="1" class="pt-3">  
                                      <v-row justify="end" class="mr-1">          
                                          <BaseButton icon_type="search" :btn_text="$t('search')" :disabled="isProcessing" @onclick="onClickButton('btnSearch')"/>                                                                           
                                      </v-row>                                                                                                  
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
                            sel_procedure="CW_SEL_CS50160_P1_1"
                            upd_procedure=""
                            select_mode="MultipleHideBox"
                            :auto_load="false"
                            :max_height="limitHeight"
                          
                            :filter_paras="[
                                  this.modelSearch.P_TCO_COMPANY_PK,
                                  this.modelSearch.P_TCO_BUSPLACE_PK,
                                  this.modelSearch.P_TCO_BUSPARTNER,
                                  this.modelSearch.P_LOCK_YN
                              ]"                   
                            :update_paras="[
                                'SEQ',                               
                              ]"
                          :header="[  
                            {dataField: 'SEQ',caption: this.$t('SEQ'), allowEditing: false },  
                            {dataField: 'LOCK_YN',caption: this.$t('lock_yn'), allowEditing: false },   
                            {dataField: 'PARTNER_NAME',caption: this.$t('partner_name'), allowEditing: false },  
                            {dataField: 'TOTAL_WEIGHT',caption: this.$t('est_qty'), allowEditing: false, formatFloat:'2'  , summaryType:'sum' }, 
                            {dataField: 'AVR_UPRICE',caption: this.$t('avr_uprice'), allowEditing: false, formatFloat:'0'  }, 
                            {dataField: 'EST_AMOUNT',caption: this.$t('est_amount'), allowEditing: false, formatFloat:'0'  , summaryType:'sum' }, 

                            {dataField: 'AR_BALANCE',caption: this.$t('ar_balance'), allowEditing: false, formatFloat:'0'  , summaryType:'sum' }, 
                            {dataField: 'SETTLE_BAL',caption: this.$t('settlement_balance'), allowEditing: false, formatFloat:'0'  , summaryType:'sum' }, 
                            
                            {dataField: 'GAP_AMT',caption: this.$t('gap_amt'), allowEditing: false, formatFloat:'0'  }, 
                            {dataField: 'GAP_RATE',caption: this.$t('gap_rate'), allowEditing: false, formatFloat:'2'  }, 
                            {dataField: 'CCY',caption: this.$t('ccy'), allowEditing: false },   
                            {dataField: 'REASON',caption: this.$t('reason'), allowEditing: true },   
                            
                            {dataField: 'LOCK_TIME',caption: this.$t('lock_time'), allowEditing: false },  
                            {dataField: 'LOCK_BY',caption: this.$t('lock_by'), allowEditing: false }  ,
                            {dataField: 'UNLOCK_TIME',caption: this.$t('unlock_time'), allowEditing: false },  
                            {dataField: 'UNLOCK_BY',caption: this.$t('unlock_by'), allowEditing: false }                                                                                                                        
                          ]"           
                          />
                        </v-col>
                      </v-row>
                    </v-card>                      
                  </v-col>
                </v-row>
              </v-col>
            </v-row>    
          </v-container>   
        </v-card-text>
      </v-card>  
    </v-dialog>        
    
  </v-container>
</template>

<script>



export default {
  layout: "default",
  middleware: "user",

  components: {  
   
  },
  data: () => ({
    dialogIsShow: false,
    dataList: {
      lstCompany1: [],
      lstCompany2: [],
      lstBizCenter1: [],
      lstLockYN:[],          
    },
    selectedTab: "1",
    CustomerType: "",
    chkCheckAll1: false,
       

    modelSearch:{      
      P_TCO_COMPANY_PK: "",
      P_TCO_BUSPLACE_PK: "",
      P_TCO_BUSPARTNER: "",
      P_APPLY_TO_FR: "",
      P_APPLY_TO_TO: "",      
      P_LOCK_YN: ""   ,
      consignor_name:""   
    },


    objClick: "",
    
    cellDblClickGrdDetail: {}
  }),
  created() {
    /*TODO: */ 
    this.SYS_SEL_LIST_COMPANY([this.user.PK]);  
    this.dataList.lstLockYN = [{PK: "", TEXT: "ALL"}, {PK: "Y", TEXT: "Y"}, {PK: "N", TEXT: "N"}];
    this.modelSearch.P_LOCK_YN = "";
  },


  watch: {
    dialogIsShow(val)
    {
      if(val)
        {
           this.$nextTick(() => {
            this.$refs.grdDetail01.loadData();   
          });
            
        }
        else
        {
          this.$refs.grdDetail01.Clear();
        }
    }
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
    }
  },
  methods: {


    onClickButton(obj) {
      switch (obj) {
        case "btnSearch":
          this.$refs.grdDetail01.loadData();        
          break;             
      }
    },

    onChangeField(obj) {
      switch (obj) {   
        case "lstCompany1":
          this.LG_SEL_WMS_BIZ([
            this.modelSearch.P_TCO_COMPANY_PK
          ]);
          break;         
      }
    },

         
    /*NOTE: */
    

    onEndEditGrid(e) {     
    },
  
     /*NOTE: */
    async SYS_SEL_LIST_COMPANY(_param) {
      const dso = {
        type: "list",
        selpro: "SYS_SEL_LIST_COMPANY",
        para: _param,
      };
      this.dataList.lstCompany1 = await this._dsoCall(dso, "select", false);
      if (this.dataList.lstCompany1.length > 0) {
        this.modelSearch.P_TCO_COMPANY_PK = this.dataList.lstCompany1[0]["PK"];        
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
      if (this.dataList.lstBizCenter1.length > 0) {
        this.modelSearch.P_TCO_BUSPLACE_PK = this.dataList.lstBizCenter1[0]["PK"];        
      }    
     // this.$refs.grdDetail01.reRender(); 
    },
 
    /*NOTE: */
    async CW_LST_CS10020(_param) {
      const dso = {
        type: "list",
        selpro: "CW_LST_CS10020",
        para: _param
      };
      switch (_param[0]) {
        case "PRICETYPE":
          this.dataList.lstPriceType01 = await this._dsoCall(dso, "select", false);
          this.dataList.lstPriceType02  = [...this.dataList.lstPriceType01];
          this.dataList.lstPriceType01.unshift({ CODE: "", NAME: "All" });
          if (this.dataList.lstPriceType01.length > 0) {
            this.modelSearch.lstPriceType01 = this.dataList.lstPriceType01[0]["CODE"];
          }  
          if (this.dataList.lstPriceType02.length > 0) {
            this.modelSet.lstPriceType02 = this.dataList.lstPriceType02[0]["CODE"];
          }          
          break;
                  
        case "UOM":
          this.dataList.lstLockYN = await this._dsoCall(dso, "select", false);                         
          if (this.dataList.lstLockYN.length > 0) {
               this.modelSet.lstLockYN = this.dataList.lstLockYN[0]["CODE"];
           }
          break;
                      
        case "CCY":
          this.dataList.lstCurrency01 = await this._dsoCall(dso, "select", false);
          this.dataList.lstCurrency02 =  [...this.dataList.lstCurrency01];
          this.dataList.lstCurrency01.unshift({ CODE: "", NAME: "All" });                    
          this.modelSearch.lstCurrency01 = "";   
          if (this.dataList.lstTransType02.length > 0) {
            this.modelSet.lstCurrency02 = this.dataList.lstCurrency02[0]["CODE"];
          }          
          break;
        case "COLUMNS":
          this.dataList.lstColumns = await this._dsoCall(dso, "select", false);                             
           if (this.dataList.lstColumns.length > 0) {
            this.modelSet.lstColumns = this.dataList.lstColumns[0]["CODE"];
          }         
          break;   
         case "ITEMGROUP":
          this.dataList.lstItemGroup01 = await this._dsoCall(dso, "select", false);
          this.dataList.lstItemGroup01.unshift({ CODE: "", NAME: "All" });                                     
           if (this.dataList.lstItemGroup01.length > 0) {
            this.modelSearch.lstItemGroup01 = this.dataList.lstItemGroup01[0]["CODE"];
          }         
          break;                        
      }
    }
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