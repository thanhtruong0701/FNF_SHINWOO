<template>
<v-container fluid class="px-0 pt-0" v-resize="onResize">
    <v-dialog id="so_dialog" max-width="1200" v-model="dialogIsShow"> 
      <v-card>
      <v-card-title class="headline primary-gradient white--text py-2">{{ $t('so_dialog') }}
         <v-spacer></v-spacer>
         <v-icon dark @click="dialogIsShow = false">mdi-close-thick</v-icon>
      </v-card-title>
        <v-card-text class="pa-0">
          <v-container>
            <v-row align="center" justify="space-between" no-gutters class="py-1">
                
                <v-col md="2" class="px-2 py-1">
                  <BaseDatePicker :label="$t('order_from_date')" v-model="modelSearch1.P_FROM_DT" start />                  
                </v-col>
                <v-col md="2" class="px-2 py-1">
                  <BaseDatePicker :label="$t('order_to_date')" v-model="modelSearch1.P_TO_DT" default />                   
                </v-col>
                <v-col md="2" class="px-2 py-1" align="right">
                  <BaseInput :label="$t('partner')" v-model="modelSearch1.P_PARTNER" />   
                </v-col> 
                <v-col md="2" class="px-2 py-1" align="right">
                  <BaseInput :label="$t('so_so')" v-model="modelSearch1.P_SO_NO" />   
                </v-col> 
                <v-col md="2" class="px-2 py-1" align="right">
                  <BaseInput :label="$t('po_so')" v-model="modelSearch1.P_PO_NO" />   
                </v-col> 
                <v-col md="2" class="px-2 py-1" align="right">
                  <v-row justify="end" class="mr-1">          
                    <BaseButton icon_type="search" :btn_text="$t('search')" :disabled="isProcessing" @onclick="onSearch"/>                   
                  </v-row>   
                </v-col>                                    
            </v-row>            
            <v-row align="center" justify="space-between" no-gutters class="py-1">
              <v-col md="12" class="py-1">
                <DataGridView
                    column-resizing-mode="widget"
                    ref="grdDetail01"                   
                    sel_procedure="LG_SEL_2010140_POP01_1"
                    upd_procedure=""
                    select_mode="Single"
                    :auto_load="false"                  
                    :max_height="heightGrdUser"                         
                    @cellDblClick="onCellDbClick"
                    :filter_paras="[                      
                      modelSearch1.P_FROM_DT,
                      modelSearch1.P_TO_DT,                     
                      modelSearch1.P_PARTNER,
                      modelSearch1.P_SO_NO,
                      modelSearch1.P_PO_NO,
                    ]"                   
                    :update_paras="[]"
                    :header="[  
                      {dataField: 'PK',caption: 'so_m_pk', allowEditing: false, visible: false }, 
                      {dataField: 'ROWNUM',caption: this.$t('seq'), allowEditing: false},                 
                      {dataField: 'SLIP_NO',caption: this.$t('so_no'), allowEditing: false }, 
                      {dataField: 'PO_NO',caption: this.$t('po_no'), allowEditing: false },  
                      {dataField: 'PARTNER',caption: this.$t('customer'), allowEditing: false },  
                      {dataField: 'ORDER_DT',caption: this.$t('order_date'), allowEditing: false, dataType: 'date' }                                       
                    ]"                        
                />               
              </v-col>
            </v-row>
            <v-divider class="my-2"></v-divider>                   
          </v-container>   
        </v-card-text>
      </v-card>  
    </v-dialog> 
 
  </v-container>  
</template> 

<script>

export default {
  layout: 'default',
  middleware: 'user',

  components: {    
  },

  data: () => ({
    dialogIsShow: false,
    modelSearch1:
    {
    
      P_FROM_DT: "",
      P_TO_DT: "",
      P_SO_NO: "",
      P_PO_NO: "",
      P_PARTNER: ""    
    },
   
    P_SO_ARRAY_PK: "",
    objClick: "",
    txtQty: 0,
    txtRefresh: 0
  }),

  mounted() {
    this.onResize();   
  },

 created() {
  
  },
  computed: {
    user() {
      return this.$store.getters["auth/user"];
    },
    heightGrdUser() { return this.windowHeight * 0.7 },  
  },

  watch: {
    dialogIsShow(val)
    {
      if(!val)
      {
        this.$refs.grdDetail01.Clear();        
      }
    }
    
  },
  methods: {

    //============================================
    onSearch()
    {
      this.$refs.grdDetail01.loadData() ;
    },
    onCellDbClick(_event) {      
      this.dialogIsShow = false;
      this.$emit("callBackData", _event.data);                         
      
    }, 
  
  }
}
</script>
