<template>
    <v-container fluid v-resize="onResize">
    <v-row class="pt-1" dense>
        
        <v-col md="2">
            <BaseDatePicker  start v-model="F_FROM_DT" :label="$t('from_date')" />
        </v-col>
        <v-col md="2">
            <BaseDatePicker  today v-model="F_TO_DT" :label="$t('to_date')" />
        </v-col>
        <v-col md="3">
            <BaseInput
                      v-model="F_SUPPLIER_NAME"
                      :label="$t('supplier')"
                    >
                      <template v-slot:append>
                        <BaseButton icon_type="find" onlyIcon @onclick="showSupplier" />
                      </template>
                    </BaseInput>
        </v-col>
        <v-spacer></v-spacer>
       
           
        
                <BaseButton icon_type="search" :btn_text="$t('search')" @onclick="$refs.grdMaster.loadData()" />
                <BaseButton icon_type="print" :btn_text="$t('print')" @onclick="$refs.grdMaster.exportToExcelDefault()" />
        
      
    </v-row>
    <v-row class="pt-1" dense>
        <v-col cols="12">
              <DataGridView
               
                ref="grdMaster"
                sel_procedure="LG_SEL_5030115_1" 
                :auto_load="false" 
                :per_height="100"
                :filter_paras="[
                  F_FROM_DT,
                  F_TO_DT,
                  F_SUPPLIER_NAME,
                  F_SUPPLIER_PK
                ]"
                
               
              
               
                :header="[
                    {
                        dataField: 'SEQ',
                        caption: this.$t('no'),
                        allowEditing: false,
                    },
                     {
                        dataField: 'PARTNER_ID',
                        caption: this.$t('partner_id'),
                        allowEditing: false,
                    },
                     {
                        dataField: 'PARTNER_NAME',
                        caption: this.$t('partner_name'),
                        allowEditing: false,
                    },

                    {       
                        
                        caption: this.$t('order'),
                        columns: [
                            {
                                    dataField: 'PO_QTY',
                                    caption: this.$t('po_qty'),
                                    allowEditing: false,
                                    formatFloat: 0,
                                },
                                 {
                                    dataField: 'TOTAL_AMT',
                                    caption: this.$t('total_amt'),
                                    allowEditing: false,
                                    formatFloat: 0,
                                },
                        ]
                    },
                    {       
                        
                        caption: this.$t('stock_in'),
                        columns: [
                            {
                                    dataField: 'STOCK_IN_QTY',
                                    caption: this.$t('stock_in_qty'),
                                    allowEditing: false,
                                    formatFloat: 0,
                                },
                                 {
                                    dataField: 'STOCK_IN_AMOUNT',
                                    caption: this.$t('stock_in_amount'),
                                    allowEditing: false,
                                    formatFloat: 0,
                                },
                        ]
                    },    
                    {       
                        
                        caption: this.$t('not_stock_in'),
                        columns: [
                            {
                                    dataField: 'NOT_INCOME_QTY',
                                    caption: this.$t('not_income_qty'),
                                    allowEditing: false,
                                    formatFloat: 0,
                                },
                                 {
                                    dataField: 'NOT_INCOME_AMOUNT',
                                    caption: this.$t('not_income_amount'),
                                    allowEditing: false,
                                    formatFloat: 0,
                                },
                        ]
                    },     
                    {       
                        
                        caption: this.$t('stock_in_ratio'),
                        columns: [
                            {
                                    dataField: 'STOCK_IN_RATIO_QTY',
                                    caption: this.$t('stock_in_ratio_qty'),
                                    allowEditing: false,
                                    formatFloat: 2,
                                },
                                 {
                                    dataField: 'STOCK_IN_RATIO_AMOUNT',
                                    caption: this.$t('stock_in_ratio_amount'),
                                    allowEditing: false,
                                    formatFloat: 2,
                                },
                        ]
                    },                
                    ]"
              />
            </v-col>
    </v-row>
     <partner-dialog ref="partnerDialog" @callBackData="handleReturnedPartner" />
    </v-container>
</template>
<script>
export default {
  layout: "default",
  middleware: "user",

  components: {
   PartnerDialog: () => import("@/components/dialog/PartnerDialog"),
  },
  data: () => ({
    seft: this,
    headers:[],
    F_FROM_DT: "",
    F_TO_DT:"",
    F_SUPPLIER_NAME:"",
    F_SUPPLIER_PK: "",


    selectfrompopup: false,


    
  }),
  created() {
     
  },
  watch: {
    F_SUPPLIER_NAME(val){
      if(this.selectfrompopup == false){
        this.F_SUPPLIER_PK = "";
      }
    }
  },
  mounted() {    
    
     

  },
  computed: {
    user() {
      return this.$store.getters["auth/user"];
    },
    
     
  },
  methods: {

    showSupplier(){
        this.$refs.partnerDialog.dialogIsShow = true
    },

    handleReturnedPartner(val){
      let that = this;
      this.selectfrompopup = true,
      this.F_SUPPLIER_NAME = val.PARTNER_NAME;
      this.F_SUPPLIER_PK = val.PK ;

    setTimeout(() => {
   
        that.selectfrompopup = false;
    
      }, 500);
    }
    
    
  

  },
}
</script>