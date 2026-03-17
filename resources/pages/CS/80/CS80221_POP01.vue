<template>
<v-container fluid class="px-0 pt-0" v-resize="onResize">
  <v-dialog id="Weekly Detail" max-width="1300" v-model="dialogIsShow"> 
      <v-card>
      <v-card-title class="headline primary-gradient white--text py-2">{{ $t('weekly_detail') }}
         <v-spacer></v-spacer>
         <v-icon dark @click="dialogIsShow = false">mdi-close-thick</v-icon>
      </v-card-title>
        <v-card-text class="pa-0">
          <v-container>   
              <v-row align="center" justify="space-between" no-gutters>               
                <v-col md="12">                 
                  <v-card class="pa-2 py-0 rounded" outlined tile>
                    
                    <v-row class="pt-1" align="center" justify="space-between" >     
                        <v-col md="1" class="pt-0">
                          <BaseInput v-model="modelSearch.P_IO_TYPE_NAME" :label="$t('in_out_type')" readonly  />                          
                        </v-col>
                        <v-col md="2" class="pt-0">
                          <BaseInput v-model="modelSearch.P_WH_NAME" :label="$t('warehouse')" readonly  />                          
                        </v-col>                     
                        <v-col md="2" class="pt-0">
                          <BaseInput v-model="modelSearch.P_PO_NO" :label="$t('po_no')"  readonly />                          
                        </v-col>   
                        <v-col md="2" class="pt-0">
                          <BaseInput v-model="modelSearch.P_REF_NO" :label="$t('reference_no')" readonly  />                          
                        </v-col>  
                        <v-col md="4" class="pt-0">
                          <BaseInput v-model="modelSearch.P_ITEM_SEARCH" :label="$t('item_name')" readonly  />                          
                        </v-col>  
                       
                        <v-col md="1" class="pt-2" align="right" justify="space-between">  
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
                    sel_procedure="CW_SEL_CS80220_POP01_1_NOCACHE"
                    upd_procedure=""
                    @setDataSource="onAfterLoad"
                    select_mode="MultipleHideBox"
                    :auto_load="false"
                    :max_height="limitHeight"
                    @onRowPrepared="onRowPrepared"
                   
                    :filter_paras="[
                          this.modelSearch.P_TCO_COMPANY_PK,
                          this.modelSearch.P_TCO_BUSPLACE_PK,                      
                          this.modelSearch.P_CONSIGNOR_PK,
                          this.modelSearch.P_STOCK_DATE_FROM,
                          this.modelSearch.P_STOCK_DATE_TO,
                          this.modelSearch.P_ITEM_PK,
                          this.modelSearch.P_WH_PK,                          
                          this.modelSearch.P_PO_NO,
                          this.modelSearch.P_REF_NO,
                          this.modelSearch.P_IO_TYPE                       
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
      
    modelSearch:{
      P_TCO_COMPANY_PK: "",
      P_TCO_BUSPLACE_PK: "",
      P_CONSIGNOR: "",
      P_CONSIGNOR_PK: "",
      P_ITEM_SEARCH: "",
      P_STOCK_DATE_FROM: "",
      P_STOCK_DATE_TO: "",
      P_ITEM_PK: ""   ,
      P_DATE1: "",
      P_PO_NO: "",
      P_REF_NO: "",
      P_IO_TYPE: "",
      P_IO_TYPE_NAME: "",
      P_WH_NAME: "",
      P_WH_PK: ""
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
      return this.windowHeight * 0.5;
    },
    cwCommonParam() {
      return {...this.$store.getters["auth/cwCommonParam"]}
    },
    headers1() {
      return [  
                    {dataField: 'IN_OUT_TYPE_NAME',caption: this.$t('in_out_type'), allowEditing: false},
                    {dataField: 'RO_DATE',caption: this.$t('ro_date'), allowEditing: false}, 
                    {dataField: 'RO_NO',caption: this.$t('ro_no'), allowEditing: false},
                    {dataField: 'DO_DATE',caption: this.$t('do_date'), allowEditing: false},
                    {dataField: 'DO_NO',caption: this.$t('do_no'), allowEditing: false},
                    {dataField: 'WH_NAME',caption: this.$t('wh_name'), allowEditing: false, visible: false},
                    {dataField: 'PO_NO',caption: this.$t('po_no'), allowEditing: false, visible: false},
                    {dataField: 'REF_NO',caption: this.$t('ref_no'), allowEditing: false, visible: false},
                    {dataField: 'ITEM_CODE',caption: this.$t('item_code'), allowEditing: false}, 
                    {dataField: 'ITEM_NAME',caption: this.$t('item_name'), allowEditing: false},                     
                    {dataField: 'QTY',caption: this.$t('qty'), allowEditing: false, formatFloat: this.cwCommonParam.CW_F_NUM1 },
                    {dataField: 'TOTAL_WEIGHT',caption: this.$t('total_weight'), allowEditing: false, formatFloat: this.cwCommonParam.CW_F_NUM3 },                                
                                                                                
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
