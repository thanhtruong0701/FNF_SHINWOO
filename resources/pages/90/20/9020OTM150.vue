<template>
  <v-container fluid class="px-0 pt-0" v-resize="onResize">
    <v-card class="pa-2 pt-0">
      <v-row align="center" justify="space-between" class="pt-2">
        <v-col md="6">
          <v-row align="center" justify="space-between" class="pt-2">
            <v-col md="4" class="pt-0">
              <BaseDatePicker v-model="common.dtDateFrom" default :label="$t('date_from')"></BaseDatePicker>            
            </v-col> 
            <v-col md="4" class="pt-0">
              <BaseDatePicker v-model="common.dtDateTo" default :label="$t('date_to')"></BaseDatePicker>            
            </v-col>               
            <v-col md="4" class="pt-0">
              <BaseInput
                  v-model="common.txtCustomerName"
                  :label="$t('customer')"
                >           
              </BaseInput>  
            </v-col>  
          </v-row>
          <v-row align="center" justify="space-between" class="pt-0">  
            <v-col md="4" class="pt-0">
              <BaseInput
                  v-model="common.txtItemName"
                  :label="$t('item')"              
                >          
              </BaseInput>      
            </v-col>    
            <v-col md="2" class="pt-0">                   
              <BaseSelect
                :label="$t('view_option')"
                v-model="common.lstOptionView"
                :lstData="dataList.lstOptionView"
                item-text="TEXT"
                item-value="PK"                   
              />     
            </v-col>   
            <v-col md="6" class="pt-0">                   
              <v-row justify="end" class="mr-1">
                <BaseButton icon_type="search" :btn_text="$t('search')" :disabled="isProcessing" @onclick="OnSearch(1)"/>
              </v-row>   
            </v-col>                  
          </v-row>
        </v-col>
        <v-col md="6">
          <v-row align="center" justify="space-between" class="pt-0">
            <v-col md="12" class="pt-0">              
              <i> *Domestic판매의 경우(CCY : VND), 검색달의 월말환율로 USD금액이 나타납니다. </i>                           
            </v-col>         
          </v-row>
          <v-row align="center" justify="space-between" class="pt-0">
            <v-col md="12" class="pt-0">                           
              <i> *기간설정 검색시에는 검색기간 마지막달의 월말 환율로 USD금액이 나타납니다. </i>                       
            </v-col>         
          </v-row>
          <v-row align="center" justify="space-between" class="pt-0">
            <v-col md="12" class="pt-0">              
              <i> *Oversea판매의 경우(CCY : USD), A/R slip에서 가져온 VND와 USD 금액으로 환율을 계산해서 보여줍니다. </i>                   
            </v-col>         
          </v-row>
        </v-col>         
      </v-row>
      
    </v-card>    

            <v-card class="pt-0">
              <v-row align="center" justify="space-between" class="pt-0">
                <v-col cols="12" class="pt-0">
                  <DataGridView ref="grdDetail11" 
                    column-resizing-mode="widget" 
                    :auto_load="false" select_mode="MultipleHideBox" 
                    :max_height="this.windowHeight * 0.75"                    
                    sel_procedure="LG_SEL_9020OTM150_1" 
                    @onRowPrepared = "onRowPreparedGrid11"
                    :filter_paras="[
                                  common.lstFactory,
                                  common.lstOptionView,
                                  common.dtDateFrom,
                                  common.dtDateTo,
                                  common.txtCustomerName,
                                  common.txtItemName                                                                    
                                  ]"                                    
                    
                    :header="[  
                      {dataField: 'FAC',caption: this.$t('factory'), allowEditing: false, width: 80, allowMerge: true }, 
                      {dataField: 'GRP_NM',caption: this.$t('group_name') , allowEditing: false, width: 120, allowMerge: true  },                      
                      {dataField: 'PARTNER_ID',caption: this.$t('customer_id'), allowEditing: false, width: 80, allowMerge: true }, 
                      {dataField: 'PARTNER_NAME',caption: this.$t('customer_name'), allowEditing: false, width: 200, allowMerge: true },
                      {dataField: 'COM_TYPE',caption: this.$t('cus_type'), allowEditing: false, width: 60 },  
                      {dataField: 'ITEM_CODE',caption: this.$t('item_code'), allowEditing: false, width: 80 },
                      {dataField: 'ITEM_NAME',caption: this.$t('item_name'), allowEditing: false, width: 250 }, 
                      {dataField: 'UOM',caption: this.$t('uom'), allowEditing: false, width: 50 },                          
                      {dataField: 'QTY',caption: this.$t('item_qty'), allowEditing: false, formatFloat:'0', width: 80 },
                      {dataField: 'AMT_VND',caption: this.$t('item_amt_vnd'), allowEditing: false, formatFloat:'2', width: 120 },
                      {dataField: 'CCY',caption: this.$t('ccy'), allowEditing: false, width: 50 },
                      {dataField: 'EX_RATE',caption: this.$t('ex_rate'), allowEditing: false, formatFloat:'2', width: 80 },
                      {dataField: 'AMT_USD',caption: this.$t('item_amt_usd'), allowEditing: false, formatFloat:'2', width: 100 },
                      {dataField: 'ADV_VND',caption: this.$t('avg_price_vnd'), allowEditing: false, formatFloat:'2', width: 100 },
                      {dataField: 'ADV_USD',caption: this.$t('avg_price_usd'), allowEditing: false, formatFloat:'2', width: 80 },                      
                                                              
                    ]"           
                    />                     
                </v-col>             
              </v-row>
            </v-card>
              
  </v-container>
</template>

<script>

export default {
  layout: "default",
  middleware: "user",
  
  components: {
   
  },
  data: () => ({
   
    isBegin: 1,
   
    dataList: {
      headerGrid01: [],
      headerGrid11: [],
     
      lstFactory1: [], 
   
      lstOptionView:[]        
    },
    isShowMess: "N",
    selectedTab: "1",
    common: {    
      dtDateFrom: ""  ,
      dtDateTo: "",
      lstFactory: "",   
      txtCustomerName: "",
      txtItemName: "",
      lstOptionView: "IT"      
    },

    lstHeader01:[],
    limitHeight01: 0,
    limitHeight02: 0,
    objClick: "",
    cellDblClickgrdDetail01: {}
  }),
  created() {
    this.dataList.lstOptionView = [{PK: 'IT', TEXT: this.$t('item')}, {PK: 'STIT', TEXT: this.$t('st_item')}]   
    /*TODO: */
   //this.SYS_SEL_LIST_COMPANY([this.user.PK, '', '', '', '', 5]);
   //this.limitHeight();
   //this.initView();
   //this.getWeekDF();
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
    
  },
  methods: {
    
    limitHeight() {
      this.limitHeight01 =  this.windowHeight - 250;
      this.limitHeight02 =  this.windowHeight - 250;
    },


    OnSearch(obj) {            
       this.$refs.grdDetail11.loadData();         
    },
    onRowPreparedGrid11(e) {      
      this.onRowPreparedGrid_ALL(e);
    },
    
    onRowPreparedGrid_ALL(e) {      
      if(e.rowType === "data") {       
        if(e.data.ROW_ORD === 1) {
          e.rowElement.style.fontWeight = "bold"
          e.rowElement.style.background = "#FFFFCC";
       
        }
        else if(e.data.ROW_ORD === 2) {
          e.rowElement.style.fontWeight = "bold"
          e.rowElement.style.background = "#D7B3B3";
        }
        else if(e.data.ROW_ORD === 3) {
          e.rowElement.style.fontWeight = "bold"
          e.rowElement.style.background = "#EE82EE";
        }
        else if(e.data.ROW_ORD === 4) {
          e.rowElement.style.fontWeight = "bold"
          e.rowElement.style.background = "#CC00CC";
        }
      }  
    },
    
  
    /*NOTE: */
    async SYS_SEL_LIST_COMPANY(_param) {
      const dso = {
        type: "list",
        selpro: "GSF20_LG_GET_COMMON_LIST",
        para: _param,
      };
      this.dataList.lstFactory1 = await this._dsoCall(dso, "select", false);
      if (this.dataList.lstFactory1.length > 0) {
        this.common.lstFactory = this.dataList.lstFactory1[0]["PK"];        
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
