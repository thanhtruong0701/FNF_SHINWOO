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
                        <v-col md="4" class="pt-0">
                          <v-text-field
                            v-model="modelSearch1.P_ITEM_SEARCH"
                            :label="$t('Item')"                                            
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
                        <v-col md="2"  class="pt-0">  
                          <BaseSelect :label="$t('storage_type')" v-model="modelSearch1.P_STORAGE_TYPE" :lstData="lstStorageType" item-text="TEXT" item-value="PK" />
                        </v-col>
                        <v-col md="2"  class="pt-0">  
                          <BaseSelect :label="$t('search_option')" v-model="modelSearch1.P_SEARCH_OPTION" :lstData="lstSearchOption" item-text="TEXT" item-value="PK" />
                        </v-col>
                        <v-col md="2" class="pt-2" align="right" justify="space-between">  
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
                    sel_procedure="CW_SEL_CS80071V2_POP01_1"
                    upd_procedure=""
                    @setDataSource="onAfterLoad"
                    select_mode="MultipleHideBox"
                    :auto_load="false"
                    :max_height="limitHeight"
                    @onRowPrepared="onRowPrepared"
                   
                    :filter_paras="[
                          this.modelSearch1.P_TCO_COMPANY_PK,
                          this.modelSearch1.P_TAC_ABPL_PK,                      
                          this.modelSearch1.P_CONSIGNOR_PK,
                          this.modelSearch1.P_STOCK_DATE_FROM,
                          this.modelSearch1.P_STOCK_DATE_TO,
                          this.modelSearch1.P_ITEM_PK,
                          this.modelSearch1.P_STORAGE_TYPE,
                          this.modelSearch1.P_SEARCH_OPTION                                                  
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
    
   
  </v-container>
</template>

<script>

import DateControlPicker from '@/components/control/DateControl';
import DatePicker from "@/components/control/DatePicker";


export default {
  layout: "default",
  middleware: "user",

  components: {
    "date-picker": DatePicker,
    'date-control': DateControlPicker
    
  },
  data: () => ({
    dialogIsShow: false,
    dataList: {
     
      selectList:[],
      selectedDatas:[]
    },
    lstStorageType: [],
    lstSearchOption: [],
    selectedTab: "1",
    CustomerType: "",
    returnRows1: 0, 
      
    modelSearch1:{
      P_TCO_COMPANY_PK: "",
      P_TAC_ABPL_PK: "",
      P_CONSIGNOR: "",
      P_CONSIGNOR_PK: "",
      P_ITEM_SEARCH: "",
      P_STOCK_DATE_FROM: "",
      P_STOCK_DATE_TO: "",
      P_ITEM_PK: ""   ,
      P_DATE1: "",
      P_STORAGE_TYPE: "",
      P_SEARCH_OPTION: ""   
    },
     
    objClick: "",
   
    cellDblClickGrdDetail: {}
  }),
  created() {
    /*TODO: */ 
    this.lstStorageType = [{PK: "", TEXT: this.$t('all')},{PK: "MAN", TEXT: this.$t('manual')}, {PK: "AUTO", TEXT: this.$t('auto')}];
    this.lstSearchOption = [{PK: "", TEXT: this.$t('all')},{PK: "1", TEXT: this.$t('end_loc_dif_end_pallet')}];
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
                    {dataField: 'LOCATION_ID',caption: this.$t('loacation_id') , allowEditing: false },     
                    {dataField: 'WEIGHT_UNIT',caption: this.$t('w/cnt'), allowEditing: false, formatFloat: this.cwCommonParam.CW_F_NUM1 },           
                    {
                      caption: this.$t("begin"),
                      alignment: "center",
                      columns: [                        
                        {dataField: 'BEGIN_QTY',caption: this.$t('ctn'), allowEditing: false, formatFloat: this.cwCommonParam.CW_F_NUM2 },
                        {dataField: 'BEGIN_TOTAL_WEIGHT',caption: this.$t('qty(kg)'), allowEditing: false, formatFloat: this.cwCommonParam.CW_F_NUM3 },
                        {dataField: 'BEGIN_PALLET_QTY',caption: this.$t('loc_count'), allowEditing: false, formatFloat: 0, width: 70 },     
                        {dataField: 'BEGIN_PLT_COUNT',caption: this.$t('pallet_count'), allowEditing: false, formatFloat: 0, width: 70 }      
                      ],
                    },
                    {
                      caption: this.$t("in"),
                      alignment: "center",
                      columns: [                      
                        {dataField: 'IN_QTY',caption: this.$t('ctn'), allowEditing: false, formatFloat: this.cwCommonParam.CW_F_NUM2 },
                        {dataField: 'IN_TOTAL_WEIGHT',caption: this.$t('qty(kg)'), allowEditing: false, formatFloat: this.cwCommonParam.CW_F_NUM3 },
                        {dataField: 'IN_PALLET_QTY',caption: this.$t('loc_count'), allowEditing: false, formatFloat: 0, width: 70 },   
                        {dataField: 'IN_PLT_COUNT',caption: this.$t('pallet_count'), allowEditing: false, formatFloat: 0, width: 70 }            
                      ],
                    },
                    {
                      caption: this.$t("out"),
                      alignment: "center",
                      columns: [                    
                        {dataField: 'OUT_QTY',caption: this.$t('ctn'), allowEditing: false, formatFloat: this.cwCommonParam.CW_F_NUM2 },
                        {dataField: 'OUT_TOTAL_WEIGHT',caption: this.$t('qty(kg)'), allowEditing: false, formatFloat: this.cwCommonParam.CW_F_NUM3 } ,
                        {dataField: 'OUT_PALLET_QTY',caption: this.$t('loc_count'), allowEditing: false, formatFloat: 0, width: 70 } ,
                        {dataField: 'OUT_PLT_COUNT',caption: this.$t('pallet_count'), allowEditing: false, formatFloat: 0, width: 70 }                  
                      ],
                    },
                    {
                      caption: this.$t("end"),
                      alignment: "center",
                      columns: [                       
                        {dataField: 'END_QTY',caption: this.$t('ctn'), allowEditing: false, formatFloat: this.cwCommonParam.CW_F_NUM2 },
                        {dataField: 'END_TOTAL_WEIGHT',caption: this.$t('qty(kg)'), allowEditing: false, formatFloat: this.cwCommonParam.CW_F_NUM3 },
                        {dataField: 'END_PALLET_QTY',caption: this.$t('loc_count'), allowEditing: false, formatFloat: 0, width: 70 },
                         {dataField: 'END_PLT_COUNT',caption: this.$t('pallet_count'), allowEditing: false, formatFloat: 0, width: 70 }           
                      ],
                    },
                    {dataField: 'OUT_DEVIDE_YN',caption: this.$t('out_devide_yn'), allowEditing: false, width: 100},
                    {dataField: 'IN_ADD_YN',caption: this.$t('in_add_yn'), allowEditing: false, width: 100},                       
                                                                                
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
            this.modelSearch1.P_TCO_COMPANY_PK, this.modelSearch1.P_TAC_ABPL_PK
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
