<template>
    <v-container fluid v-resize="onResize">
    <v-row class="pt-1" dense>
        
        <v-col md="2">
            <BaseDatePicker month today v-model="F_MONTH" :label="$t('month')" />
        </v-col>
        <v-col md="2">
             <BaseInput v-model="F_ITEM" :label="$t('item')" />
        </v-col>
        <v-spacer></v-spacer>
       
           
        
                <BaseButton icon_type="search" :btn_text="$t('search')" @onclick="onLoadData()" />
                <BaseButton icon_type="print" :btn_text="$t('print')" @onclick="$refs.grdMaster.exportToExcelDefault()" />
        
      
    </v-row>
    <v-row class="pt-1" dense>
        <v-col cols="12">
              <DataGridView
               
                ref="grdMaster"
                sel_procedure="LG_SEL_PU5030093_1"
                :auto_load="false"
                :per_height="100"
                :filter_paras="[
                  F_MONTH,
                  F_ITEM,
                ]"
                
               
              
               
                :header="headers"
              />
            </v-col>
    </v-row>
    </v-container>
</template>
<script>
export default {
  layout: "default",
  middleware: "user",

  components: {
   
  },
  data: () => ({
    seft: this,
    headers:[],
    F_MONTH: "",
    F_ITEM:"",
    
  }),
  created() {
     
  },
  watch: {
    
  },
  mounted() {    
    this.createHeader();  
     

  },
  computed: {
    user() {
      return this.$store.getters["auth/user"];
    },
    
     
  },
  methods: {

    onLoadData(){
      this.createHeader();
      this.$refs.grdMaster.loadData();
    },

    createHeader(){
      this.headers = [
        {
          dataField: 'ITEM_CODE',
          caption: this.$t('item_code'),
          allowEditing: false,
        },
        {
          dataField: 'ITEM_NAME',
          caption: this.$t('item_name'),
          allowEditing: false,
        },
        {
          dataField: 'SALE_PLAN',
          caption: this.$t('sale_plan'),
          allowEditing: false,
        },
         {
          dataField: 'PRO_PLAN_QTY',
          caption: this.$t('pro_plan_qty'),
          allowEditing: false,
        }
        ,
         {
          dataField: 'PRO_QTY',
          caption: this.$t('pro_qty'),
          allowEditing: false,
        },
         {
          dataField: 'SALE_QTY',
          caption: this.$t('sale_qty'),
          allowEditing: false,
        },
         {
          dataField: 'STOCK_QTY',
          caption: this.$t('stock_qty'),
          allowEditing: false,
        }
        ,
         {
          dataField: 'SALE_RATIO',
          caption: this.$t('sale_ratio'),
          allowEditing: false,
        }

      ] ;


      var m = Number(this.F_MONTH.substr(4, 2));

    
      

      //const monthNames = ["JANUARY", "FEBRUARY", "MARCH", "APRIL", "MAY", "JUNE", "JULY", "AUGUST", "SEPTEMBER", "OCTOBER", "NOVEMBER", "DECEMBER" ] ;
       const monthNames = ["jan", "feb", "mar", "apr", "may", "jun", "jul", "aug", "sep", "oct", "nov", "dec" ] ;
        const monthTypes = ["JAN_01", "FEB_02", "MAR_03", "APR_04", "MAY_05", "JUN_06", "JUL_07", "AUG_08", "SEP_09", "OCT_10", "NOV_11", "DEC_12" ] ;

      for(var ii = m - 7; ii < m;ii++ ){
          var jj = ii;
          if( jj < 0){
              jj = jj+ 12;
          }
         this.headers.push({
             dataField: monthTypes[jj],
            caption: this.$t(monthNames[jj]),
            allowEditing: false,
            formatFloat: 0,
            summaryType: 'sum',
          });
      }

      this.$refs.grdMaster.reRender();
    }
    
    
  

  },
}
</script>