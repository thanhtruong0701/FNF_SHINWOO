<template>
  <v-container fluid class="px-0 pt-0" v-resize="onResize">
    <BaseTabs>
      <BaseTab :name="$t('by_all_customer')">
        <v-card class="pa-2 pt-0">
          <v-row align="center" justify="space-between" class="pt-2">
                <v-col md="2" class="pt-0">                   
                  <BaseSelect
                    :label="$t('Date_Type')"
                    v-model="tab01.lstDateType"
                    :lstData="dataList.lstDateType"
                    item-text="TEXT"
                    item-value="PK"                   
                  />     
                </v-col>  
                <v-col md="1" class="pt-0">
                  <BaseDatePicker v-model="tab01.dtMonth" month default :label="$t('month')"></BaseDatePicker>            
                </v-col>  
                <v-col md="1" class="pt-0">
                  <BaseDatePicker v-model="tab01.dtDateFrom" default :label="$t('date_from')" readonly></BaseDatePicker>            
                </v-col> 
                <v-col md="1" class="pt-0">
                  <BaseDatePicker v-model="tab01.dtDateTo" default :label="$t('date_to')" readonly></BaseDatePicker>            
                </v-col>               
                <v-col md="2" class="pt-0">
                  <BaseInput
                      v-model="tab01.txtCustomerName"
                      :label="$t('customer')"
                    >           
                  </BaseInput>  
                </v-col> 
                <v-col md="2" class="pt-0">                   
                  <BaseSelect
                    :label="$t('ccy_convert')"
                    v-model="tab01.lstCCYConvert"
                    :lstData="dataList.lstCCYConvert"
                    item-text="NAME"
                    item-value="CODE"                   
                  />     
                </v-col>              
                <v-col md="1" class="pt-0">
                  <BaseInput
                      v-model="tab01.txtCCYUnit"
                      :label="$t('ccy_unit')" 
                      number             
                    >          
                  </BaseInput>      
                </v-col>    
                
                <v-col md="2" class="pt-0">                   
                  <v-row justify="end" class="mr-1">
                    <BaseButton icon_type="search" :btn_text="$t('search')" :disabled="isProcessing" @onclick="OnSearch(1)"/>
                    <BaseButton icon_type="save" :btn_text="$t('save')" :disabled="isProcessing"  @onclick="onSave(1)"/>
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
                    sel_procedure="LG_SEL_9020OTM160_01_1" 
                    upd_procedure="LG_UPD_9020OTM160_01_1"
                    @onRowPrepared = "onRowPreparedGrid11"
                    :filter_paras="[
                                  tab01.dtMonth,
                                  tab01.txtCustomerName,
                                  tab01.txtCCYUnit,
                                  tab01.lstCCYConvert,
                                  tab01.lstDateType                                                                   
                                  ]"  
                    :update_paras="[ 
                              'PARTNER_ID',
                              'PARTNER_NAME',
                              'ORDER_TYPE',
                              'ITEM_AMOUNT',
                              'TAX_AMOUNT',
                              'TOTAL_AMOUNT',
                              'CCY',
                              'CCY_AMOUNT',
                              'CHK_YN',
                              'P_MONTH',
                              'PK',     
                              ]"                                                
                    :header="[                        
                      {dataField: 'PARTNER_ID',caption: this.$t('customer_id'), allowEditing: false, width: 80 }, 
                      {dataField: 'PARTNER_NAME',caption: this.$t('customer_name'), allowEditing: false, width: 250 },
                      {dataField: 'ORDER_TYPE',caption: this.$t('cus_type'), allowEditing: false, width: 60 },  
                                             
                      {dataField: 'ITEM_AMOUNT',caption: this.$t('item_amount'), allowEditing: false, formatFloat:'2', width: 120 },
                      {dataField: 'TAX_AMOUNT',caption: this.$t('tax_amount'), allowEditing: false, formatFloat:'2', width: 120 },
                      {dataField: 'TOTAL_AMOUNT',caption: this.$t('total_amount'), allowEditing: false, formatFloat:'2', width: 120 },

                      {dataField: 'CCY',caption: this.$t('ccy'), allowEditing: false, width: 60 },  

                      {dataField: 'CCY_AMOUNT',caption: this.tab01.lstCCYConvert + ' ' + this.$t('amount'), allowEditing: false, formatFloat:'2', width: 120 },
                      {dataField: 'CHK_YN',caption: this.$t('check'), allowEditing: true, dataType: 'checkbox' }                
                                                              
                    ]"           
                    />                     
                </v-col>             
              </v-row>
            </v-card>
      </BaseTab>
      <BaseTab :name="$t('by_one_customer')">
        <v-row align="center" justify="space-between" class="pt-0">
          <v-col md="4" class="pt-0"> 
            <v-card class="pa-2 pt-0">
              <v-row align="center" justify="space-between" class="pt-2">                    
                    <v-col md="4" class="pt-0">
                      <BaseDatePicker v-model="tab02.dtDateFrom" default :label="$t('date_from')" ></BaseDatePicker>            
                    </v-col> 
                    <v-col md="4" class="pt-0">
                      <BaseDatePicker v-model="tab02.dtDateTo" default :label="$t('date_to')" ></BaseDatePicker>            
                    </v-col>               
                                
                    <v-col md="4" class="pt-0">                   
                      <v-row justify="end" class="mr-1">
                        <BaseButton icon_type="search" :btn_text="$t('search')" :disabled="isProcessing" @onclick="OnSearch(2)"/>
                      </v-row>   
                    </v-col>                      
              </v-row>
              <v-row align="center" justify="space-between" class="pt-0">                                
                    <v-col md="12" class="pt-0">
                      <BaseInput
                          v-model="tab02.txtCustomerName"
                          :label="$t('customer')"
                        >           
                      </BaseInput>  
                    </v-col>                                 
              </v-row>              
            </v-card>    

              <v-card class="pt-0">
                <v-row align="center" justify="space-between" class="pt-0">
                  <v-col cols="12" class="pt-0">
                    <DataGridView ref="grdDetail21" 
                      column-resizing-mode="widget" 
                      :auto_load="false" select_mode="MultipleHideBox" 
                      :max_height="this.windowHeight * 0.75"                    
                      sel_procedure="LG_UPD_9020OTM160_02_1"   
                      @cellClick="onRowClickDetail"                   
                      :filter_paras="[
                                    tab02.dtDateFrom,
                                    tab02.dtDateTo,
                                    tab02.txtCustomerName                                                               
                                    ]"  
                      :update_paras="[                                 
                                'PK',     
                                ]"                                                
                      :header="[                        
                        {dataField: 'PARTNER_ID',caption: this.$t('customer_id'), allowEditing: false, width: 80 }, 
                        {dataField: 'PARTNER_NAME',caption: this.$t('customer_name'), allowEditing: false}
                                       
                      ]"           
                      />                     
                  </v-col>             
                </v-row>
              </v-card>
          </v-col>    
          <v-col md="8" class="pt-0"> 
            <v-card class="pa-2 pt-0">
              <v-row align="center" justify="space-between" class="pt-2">
                    <v-col md="3" class="pt-0">
                      <BaseInput
                          v-model="tab02.txtPONo"
                          :label="$t('po_no')"
                        >           
                      </BaseInput>  
                    </v-col>  
                    <v-col md="3" class="pt-0">
                      <BaseInput
                          v-model="tab02.txtItem"
                          :label="$t('item')"
                        >           
                      </BaseInput>  
                    </v-col>                     
                    <v-col md="2" class="pt-0">
                      <BaseDatePicker v-model="tab02.dtArDate" default :label="$t('date_from')">
                         <template v-slot:append>
                          <BaseButton
                            icon_type="set"
                            onlyIcon
                            @onclick="onSetARDate"
                          /> </template>
                      </BaseDatePicker>            
                    </v-col>                             
                    
                    <v-col md="4" class="pt-0">                   
                      <v-row justify="end" class="mr-1">
                        <BaseButton icon_type="search" :btn_text="$t('search')" :disabled="isProcessing" @onclick="OnSearch(3)"/>
                        <BaseButton icon_type="save" :btn_text="$t('save')" :disabled="isProcessing"  @onclick="onSave(3)"/>
                      </v-row>   
                    </v-col>                      
              </v-row>
              
            </v-card>    

              <v-card class="pt-0">
                <v-row align="center" justify="space-between" class="pt-0">
                  <v-col cols="12" class="pt-0">
                    <DataGridView ref="grdDetail22" 
                      column-resizing-mode="widget" 
                      :auto_load="false" select_mode="MultipleHideBox" 
                      :max_height="this.windowHeight * 0.75"                    
                      sel_procedure="LG_SEL_9020OTM160_02_2" 
                      upd_procedure="LG_UPD_9020OTM160_02_2"
                      @onRowPrepared = "onRowPreparedGrid22"
                      :filter_paras="[
                                    tab02.txtPartnerPK,
                                    tab02.dtDateFrom,
                                    tab02.dtDateTo,
                                    tab02.txtPONo ,
                                    tab02.txtItem                                                                   
                                    ]"  
                      :update_paras="[ 
                                'AR_CONFIRM_DT',
                                'PK',
                                'TABLE_NAME',
                                'CHECK_YN'                             
                                ]"                                                
                      :header="[                        
                        {dataField: 'SLIP_NO',caption: this.$t('slip_no'), allowEditing: false, width: 120 }, 
                        {dataField: 'OUT_DATE',caption: this.$t('out_date'), allowEditing: false, width: 80, dataType: 'date' },
                        {dataField: 'AR_CONFIRM_DT',caption: this.$t('ar_confirm_date'), allowEditing: true, width: 80, dataType: 'date' },  
                                              
                        {dataField: 'DETAIL_NO',caption: this.$t('detail_no'), allowEditing: false, width: 80 },
                        {dataField: 'ITEM_CODE',caption: this.$t('item_code'), allowEditing: false, width: 80, fixed: true },
                        {dataField: 'ITEM_NAME',caption: this.$t('item_name'), allowEditing: false, width: 200 },

                        {dataField: 'UOM',caption: this.$t('uom'), allowEditing: false, width: 40 },  

                        {dataField: 'OUT_QTY',caption: this.$t('out_qty'), allowEditing: false, formatFloat:'2', width: 80 },
                        {dataField: 'UNIT_PRICE',caption: this.$t('unit_price'), allowEditing: false, formatFloat:'2', width: 80 },
                        {dataField: 'ITEM_AMOUNT',caption: this.$t('item_amount'), allowEditing: false, formatFloat:'2', width: 100 },
                        {dataField: 'TAX_AMOUNT',caption: this.$t('tax_amount'), allowEditing: false, formatFloat:'2', width: 100 },
                        {dataField: 'TOTAL_AMOUNT',caption: this.$t('total_amount'), allowEditing: false, formatFloat:'2', width: 100 },

                        {dataField: 'TR_CCY',caption: this.$t('ccy'), allowEditing: false, width: 40 },  
                        {dataField: 'CHECK_YN',caption: this.$t('check'), allowEditing: true, dataType: 'checkbox' }               
                                                                
                      ]"           
                      />                     
                  </v-col>             
                </v-row>
              </v-card>
          </v-col>
          </v-row>
      </BaseTab>
    </BaseTabs>          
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
     
      lstDateType: [], 
   
      lstCCYConvert:[]        
    },
    isShowMess: "N",
    selectedTab: "1",
    tab01: {
      dtMonth: "",
      dtDateFrom: ""  ,
      dtDateTo: "",
      lstDateType: "",   
      txtCustomerName: "",
      txtCCYUnit: "1",
      lstCCYConvert: "IT"      
    },
    tab02: {
      dtDateFrom: ""  ,
      dtDateTo: "",
      lstDateType: "",   
      txtCustomerName: "",
      txtPONo: "",
      txtItem: "",
      dtArDate: "",
      txtPartnerPK: ""      
    },

    lstHeader01:[],
    limitHeight01: 0,
    limitHeight02: 0,
    objClick: "",
    cellDblClickgrdDetail01: {}
  }),
  created() {
    
    this.dataList.lstDateType = [{PK: 'DEL', TEXT: this.$t('tr_date')}, {PK: 'CDD', TEXT: this.$t('cd_date')}, {PK: 'BLD', TEXT: this.$t('bl_date')}];
    this.getListCodes();
    /*TODO: */
   //this.SYS_SEL_LIST_COMPANY([this.user.PK, '', '', '', '', 5]);
   //this.limitHeight();
   //this.initView();
   //this.getWeekDF();
  },

 watch: {      
    "tab01.lstCCYConvert"(val)
    {
       this.onGetCCYUnit();
    },
    "tab01.dtMonth"(val)
    {
      this.onGetDate();
    }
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
        if(obj=='1')
        {
          this.$refs.grdDetail11.loadData();    
        }            
        else if (obj == '2')
        {    
          this.$refs.grdDetail21.loadData();        
        } 
        else if (obj == '3')
        {    
          this.$refs.grdDetail22.loadData();        
        }                       
    },
    onSave(id)
    {
        if(id=='1')
        {
          this.$refs.grdDetail11.saveData(); 
        }            
        else if (id == '3')
        {
          this.$refs.grdDetail22.saveData();
        }
    },
    onRowClickDetail(row) {
      this.tab02.txtPartnerPK = row.data.CUST_PK;
      this.$refs.grdDetail22.loadData();  
    },

    onRowPreparedGrid11(e) {      
      this.onRowPreparedGrid_ALL(e);
    },
     onRowPreparedGrid22(e) {      
      this.onRowPreparedGrid_ALL(e);
    },
    
    onRowPreparedGrid_ALL(e) {      
      if(e.rowType === "data") {       
        if(e.data.ISTOTAL === 1) {
          e.rowElement.style.fontWeight = "bold"
          e.rowElement.style.background = "#EFCDAB";
       
        }
        // else if(e.data.ROW_ORD === 2) {
        //   e.rowElement.style.fontWeight = "bold"
        //   e.rowElement.style.background = "#D7B3B3";
        // }
        // else if(e.data.ROW_ORD === 3) {
        //   e.rowElement.style.fontWeight = "bold"
        //   e.rowElement.style.background = "#EE82EE";
        // }
        // else if(e.data.ROW_ORD === 4) {
        //   e.rowElement.style.fontWeight = "bold"
        //   e.rowElement.style.background = "#CC00CC";
        // }
      }  
    },
    onSetARDate()
    {
            let selectRows = this.$refs.grdDetail22.getSelectRowsData().length;    
            if (selectRows > 0)
              {
                  for (let i = 0; i < selectRows; i++) 
                  {
                        let pk = this.$refs.grdDetail22.getSelectRowsData()[i].PK;
                        this.$refs.grdDetail22.setCellValue("AR_CONFIRM_DT",this.tab02.dtArDate,pk);                                                 
                  } 
              }  
    },
    
    async onGetCCYUnit() {  
        const  dso = {
          type: "process",
          updpro: "LG_PRO_9020OTM160_2",
          para: [
                 this.tab01.lstCCYConvert                
                ]
        };
        let result01 = await this._dsoCall(dso, "process", false);     
        if (result01.length > 0)
        {
          this.tab01.txtCCYUnit = result01[0].CCY_UNIT;
        }

    },
    async onGetDate() {  
        const  dso = {
          type: "process",
          updpro: "LG_PRO_9020OTM160_1",
          para: [
                 this.tab01.dtMonth                
                ]
        };
        let result01 = await this._dsoCall(dso, "process", false);     
        if (result01.length > 0)
        {
          this.tab01.dtDateFrom = result01[0].P_FROM_DATE;
          this.tab01.dtDateTo = result01[0].P_TO_DATE;
        }

    },

    /*NOTE: */
    async SYS_SEL_LIST_COMPANY(_param) {
      const dso = {
        type: "list",
        selpro: "GSF20_LG_GET_tab01_LIST",
        para: _param,
      };
      this.dataList.lstDateType = await this._dsoCall(dso, "select", false);
      if (this.dataList.lstDateType.length > 0) {
        this.tab01.lstDateType = this.dataList.lstDateType[0]["PK"];        
      }     
    },
    async getListCodes() {
      let lstCommoncode = await this._getCommonCode2( ['LGCM0100'],  this.user.TCO_COMPANY_PK  );
      this.dataList.lstCCYConvert = lstCommoncode[0];    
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
