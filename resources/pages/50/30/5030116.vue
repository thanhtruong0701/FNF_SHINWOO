<template>
    <v-container fluid v-resize="onResize">
    <v-row class="pt-1" dense>
        
        <v-col md="2">
            <BaseDatePicker year today v-model="F_YEAR" :label="$t('year')" />
        </v-col>
        <v-spacer></v-spacer>
       
           
        
                <BaseButton icon_type="search" :btn_text="$t('search')" @onclick="$refs.grdMaster.loadData()" />
                <BaseButton icon_type="print" :btn_text="$t('print')" @onclick="$refs.grdMaster.exportToExcelDefault()" />
        
      
    </v-row>
    <v-row class="pt-1" dense>
        <v-col cols="12">
              <DataGridView
               
                ref="grdMaster"
                sel_procedure="LG_SEL_5030116_1" 
                :auto_load="false" 
                :per_height="100"
                :filter_paras="[
                  F_YEAR,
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
    F_YEAR: "",
    
  }),
  created() {
     this.createHeader();  
  },
  watch: {
    
  },
  mounted() {    
    
     

  },
  computed: {
    user() {
      return this.$store.getters["auth/user"];
    },
    
     
  },
  methods: {

    createHeader(){
      this.headers = [
        {
          dataField: 'PARTNER_ID',
          caption: this.$t('partner_id'),
          allowEditing: false,
        },
        {
          dataField: 'PARTNER_NAME',
          caption: this.$t('partner_name'),
          allowEditing: false,
        }

      ] ;
      

      //const monthNames = ["JANUARY", "FEBRUARY", "MARCH", "APRIL", "MAY", "JUNE", "JULY", "AUGUST", "SEPTEMBER", "OCTOBER", "NOVEMBER", "DECEMBER" ] ;
       const monthNames = ["jan", "feb", "mar", "apr", "may", "jun", "jul", "aug", "sep", "oct", "nov", "dec" ] ;
       const monthTypes = ["JAN_01", "FEB_02", "MAR_03", "APR_04", "MAY_05", "JUN_06", "JUL_07", "AUG_08", "SEP_09", "OCT_10", "NOV_11", "DEC_12" ] ;

      for(var ii =0; ii < monthNames.length;ii++ ){
         this.headers.push({
             dataField: monthTypes[ii],
            caption: this.$t(monthNames[ii]),
            allowEditing: false,
            formatFloat: 0 ,
            summaryType: 'sum',
          });
      }
    }
    
    
  

  },
}
</script>