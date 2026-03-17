<template>
  <v-container fluid class="px-0 pt-0" v-resize="onResize">
    <v-dialog id="Detail" max-width="1200" v-model="dialogIsShow"> 
      <v-card>
      <v-card-title class="headline primary-gradient white--text py-2">{{ $t('Detail') }}
         <v-spacer></v-spacer>
         <v-icon dark @click="dialogIsShow = false">mdi-close-thick</v-icon>
      </v-card-title>
        <v-card-text class="pa-0">
          <v-container>   
            <v-card class="pa-2 pt-0">
              <v-row align="center" justify="space-between" no-gutters>               
                <v-col md="12">                 
                  <v-card class="pa-2 py-0 rounded" outlined tile>
                     <v-row class="pt-1" align="center" justify="space-between" >
                        <v-col md="3" class="pt-2">
                          <v-text-field
                            v-model="modelSearch.P_RO_NO"
                            :label="$t('ro_no')"                   
                            readonly
                            dense
                            hide-details
                          />
                        </v-col>                        
                        <v-col md="3" class="pt-0">
                          <v-text-field
                            v-model="modelSearch.P_ITEM_NAME"
                            :label="$t('item')"                   
                            readonly
                            dense
                            hide-details
                            >                            
                           </v-text-field>
                        </v-col>   
                        <v-col md="2" class="pt-0">
                          <v-text-field
                            v-model="modelSearch.P_WEIGHT_UNIT"
                            :label="$t('weight_unit')"                   
                            readonly
                            dense
                            hide-details
                          />
                        </v-col>     
                        <v-col md="2" class="pt-0">
                          <BaseDatePicker
                            :label="$t('expired_date_to')"
                            v-model="modelSearch.P_EXPIRE_DATE"
                            default
                            readOnly
                          />
                        </v-col> 
                                                                    
                        <v-col md="2" class="pt-0" align="right" justify="space-between">  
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
                    sel_procedure="CW_SEL_CS80101_POP01_1_NOCACHE"
                    upd_procedure=""
                    @setDataSource="onAfterLoad"
                    select_mode="MultipleHideBox"
                    :auto_load="false"
                    :max_height="limitHeight"
                    @onRowPrepared="onRowPrepared"
                    :filter_paras="[
                          this.modelSearch.P_RO_NO,
                          this.modelSearch.P_TLG_IT_ITEM_PK,
                          this.modelSearch.P_WEIGHT_UNIT,
                          this.modelSearch.P_EXPIRE_DATE
                      ]"                   
                    :update_paras="[ 
                      'PK'                       
                      ]"
                  :header="[                                    
                    {dataField: 'RO_NO',caption: this.$t('ro_no'), allowEditing: false },                                                    
                    {dataField: 'ITEM_CODE',caption: this.$t('item_code'), allowEditing: false },
                    {dataField: 'ITEM_NAME',caption: this.$t('item_name'), allowEditing: false },                                     
                    {dataField: 'WEIGHT_UNIT',caption: this.$t('w/cnt'), allowEditing: false, formatFloat: this.cwCommonParam.CW_F_NUM1 },   
                    {dataField: 'P_COUNT',caption: this.$t('ctn'), allowEditing: false, formatFloat: this.cwCommonParam.CW_F_NUM2 },        
                    {dataField: 'QTY',caption: this.$t('Qty_Kg'), allowEditing: false, formatFloat: this.cwCommonParam.CW_F_NUM3 },   
                    {dataField: 'PALLET_NO',caption: this.$t('pallet_no'), allowEditing: false },                    
                  ]"                        
                  />
                </v-col>
              </v-row>
            </v-card>                      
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
    dataList: {

    },
    dialogIsShow: false,
   
    returnRows: 0,   
    modelSearch:{    
      P_RO_NO: "",
      P_TLG_IT_ITEM_PK: "",
      P_WEIGHT_UNIT: "",
      P_ITEM_NAME: "",
      P_EXPIRE_DATE: ""      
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
      if (val)
      {
        try
        {
          this.$refs.grdDetail01.loadData();             
        }
        catch
        {}
        
      }
      else{
        try
        {
          this.$refs.grdDetail01.Clear();
        }
        catch
        {

        }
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
      return this.windowHeight * 0.5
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

   
    onClickButton(obj) {
      switch (obj) {
        case "btnSearch":         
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
