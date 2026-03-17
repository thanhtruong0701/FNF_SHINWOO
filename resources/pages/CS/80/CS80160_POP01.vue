<template>
<v-container fluid class="px-0 pt-0" v-resize="onResize">
  <v-dialog id="Stock Location Detail" max-width="1500" v-model="dialogIsShow"> 
      <v-card>
      <v-card-title class="headline primary-gradient white--text py-2">{{ $t('daily_location_detail') }}
         <v-spacer></v-spacer>
         <v-icon dark @click="dialogIsShow = false">mdi-close-thick</v-icon>
      </v-card-title>
        <v-card-text class="pa-0">
          <v-container>   
              <v-row align="center" justify="space-between" no-gutters>               
                <v-col md="12">                 
                  <v-card class="pa-2 py-0 rounded" outlined tile>
                    
                    <v-row class="pt-1" align="center" justify="space-between" >                       
                        <v-col md="6" class="pt-0">
                          <v-text-field
                            v-model="modelSearch1.P_LOCATION_ID"
                            :label="$t('location')"                                            
                            dense
                            hide-details
                            readonly
                            >
                           </v-text-field>
                        </v-col>     
                        <v-col md="2"  class="pt-0">
                             <v-text-field
                            v-model="modelSearch1.P_DATE1"
                            :label="$t('stock_date')"                                            
                            dense
                            hide-details
                            readonly
                            >
                           </v-text-field>                                       
                        </v-col>     
                      
                        <v-col md="4" class="pt-2" align="right" justify="space-between">  
                          <v-row justify="end" class="mr-1">
                            <BaseButton icon_type="search" :btn_text="$t('search')" :disabled="isProcessing" @onclick="onClickButton('btnSearch1')"/>                           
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
                    sel_procedure="CW_SEL_CS80160_POP01_1_NOCACHE"
                    upd_procedure=""
                    @setDataSource="onAfterLoad"
                    select_mode="MultipleHideBox"
                    :auto_load="false"
                    :max_height="limitHeight"
                    @onRowPrepared="onRowPrepared"
                   
                    :filter_paras="[
                          this.modelSearch1.P_TCO_COMPANY_PK,
                          this.modelSearch1.TCO_BUSPLACE_PK,                                                
                          this.modelSearch1.P_STOCK_DATE_FROM,
                          this.modelSearch1.P_CONSIGNOR_PK,
                          this.modelSearch1.P_LOCATION_ID
                                                  
                      ]"                   
                    :update_paras="[ 
                      'PK'                       
                      ]"
                  :header="headers1"                        
                  />
                </v-col>
              </v-row>
          </v-container>   
        </v-card-text>
      </v-card>  
    </v-dialog>  
       
    <partner-dialog ref="delitoDialog" @callBackData="callBackData" />
   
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
    dialogIsShow: false,
    dataList: {
     
      selectList:[],
      selectedDatas:[]
    },
    selectedTab: "1",
    CustomerType: "",
    returnRows1: 0, 
      
    modelSearch1:{
      P_TCO_COMPANY_PK: "",
      TCO_BUSPLACE_PK: "",
      P_CONSIGNOR: "",
      P_CONSIGNOR_PK: "",
      P_LOCATION_ID: "",
      P_STOCK_DATE_FROM: "",
      P_STOCK_DATE_TO: "",
      P_ITEM_PK: ""   ,
      P_DATE1: ""    
    },
     
    objClick: "",
   
    cellDblClickGrdDetail: {}
  }),
  created() {
    /*TODO: */ 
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
      return this.windowHeight - 280;
    },
    cwCommonParam() {
      return {...this.$store.getters["auth/cwCommonParam"]}
    },
    headers1() {
      return [  
                    {dataField: 'DAILY_DATE',caption: this.$t('daily_date'), allowEditing: false}, 
                    {dataField: 'ITEM_CODE',caption: this.$t('item_code'), allowEditing: false, visible:false }, 
                    {dataField: 'ITEM_NAME',caption: this.$t('item_code'), allowEditing: false, visible:false },
                    {dataField: 'LOCATION_ID',caption: this.$t('loacation_id') , allowEditing: false },                        
                    {
                      caption: this.$t("begin"),
                      alignment: "center",
                      columns: [                        
                        {dataField: 'BEGIN_QTY',caption: this.$t('ctn'), allowEditing: false, formatFloat: this.cwCommonParam.CW_F_NUM2, summaryType: 'sum' },
                        {dataField: 'BEGIN_TOTAL_WEIGHT',caption: this.$t('qty(kg)'), allowEditing: false, formatFloat: this.cwCommonParam.CW_F_NUM3, summaryType: 'sum' },  
                        {dataField: 'BEGIN_PLT_COUNT',caption: this.$t('loc_count'), allowEditing: false, formatFloat: 0, width: 70, summaryType: 'sum' }      
                      ],
                    },
                    {
                      caption: this.$t("in"),
                      alignment: "center",
                      columns: [                      
                        {dataField: 'IN_QTY',caption: this.$t('ctn'), allowEditing: false, formatFloat: this.cwCommonParam.CW_F_NUM2, summaryType: 'sum' },
                        {dataField: 'IN_TOTAL_WEIGHT',caption: this.$t('qty(kg)'), allowEditing: false, formatFloat: this.cwCommonParam.CW_F_NUM3, summaryType: 'sum' },  
                        {dataField: 'IN_PLT_COUNT',caption: this.$t('loc_count'), allowEditing: false, formatFloat: 0, width: 70, summaryType: 'sum' }            
                      ],
                    },
                    {
                      caption: this.$t("out"),
                      alignment: "center",
                      columns: [                    
                        {dataField: 'OUT_QTY',caption: this.$t('ctn'), allowEditing: false, formatFloat: this.cwCommonParam.CW_F_NUM2, summaryType: 'sum' },
                        {dataField: 'OUT_TOTAL_WEIGHT',caption: this.$t('qty(kg)'), allowEditing: false, formatFloat: this.cwCommonParam.CW_F_NUM3, summaryType: 'sum' } ,
                        {dataField: 'OUT_PLT_COUNT',caption: this.$t('loc_count'), allowEditing: false, formatFloat: 0, width: 70, summaryType: 'sum' }                  
                      ],
                    },
                    {
                      caption: this.$t("end"),
                      alignment: "center",
                      columns: [                       
                        {dataField: 'END_QTY',caption: this.$t('ctn'), allowEditing: false, formatFloat: this.cwCommonParam.CW_F_NUM2, summaryType: 'sum' },
                        {dataField: 'END_TOTAL_WEIGHT',caption: this.$t('qty(kg)'), allowEditing: false, formatFloat: this.cwCommonParam.CW_F_NUM3, summaryType: 'sum' },                        
                         {dataField: 'END_PLT_COUNT',caption: this.$t('loc_count'), allowEditing: false, formatFloat: 0, width: 70, summaryType: 'sum' }           
                      ],
                    },                   
                  ];
    },

  },
  methods: {

    onRowPrepared(e) {  
       if(e.rowType === "data") {
       if(e.data.ISTOTAL === 1 ) 
        {
          e.rowElement.style.fontWeight = "bold"
          e.rowElement.style.background = "#FFF2CC"; //"#FFECD9";
        }     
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

    onClickButton(obj) {
      switch (obj) {
        case "btnSearch1":
          this.$refs.grdDetail01.loadData();        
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
            this.modelSearch1.P_TCO_COMPANY_PK, this.modelSearch1.TCO_BUSPLACE_PK
          ]);
          break;          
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
