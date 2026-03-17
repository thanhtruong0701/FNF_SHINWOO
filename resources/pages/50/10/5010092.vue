<template>
    <v-container fluid v-resize="onResize">
    <v-row class="pt-1" dense>
        
        <v-col md="2">
            <BaseDatePicker month today v-model="F_MONTH" :label="$t('year')" />
        </v-col>
        <v-col md="2">
           <BaseSelect
            :label="$t('type')"
            v-model="F_TYPE"
            :lstData="lsType"
            item-text="SPEC_NAME"
            item-value="PK"
            :text_all="$t('all')"
          />
        </v-col>
        <v-col md="2">
             <BaseInput v-model="F_ITEM" :label="$t('item')" />
        </v-col>

        <v-spacer></v-spacer>
       
           
        
                <BaseButton icon_type="search" :btn_text="$t('search')" @onclick="$refs.grdMaster.loadData()" />
                <BaseButton icon_type="print" :btn_text="$t('print')" @onclick="$refs.grdMaster.exportToExcelDefault()" />
        
      
    </v-row>
    <v-row class="pt-1" dense>
        <v-col cols="12">
              <DataGridView
               
                ref="grdMaster"
                sel_procedure="LG_SEL_5010092_1"
                :auto_load="false"
                :per_height="100"
                :filter_paras="[
                  F_MONTH,
                  F_TYPE,
                  F_ITEM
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
    F_TYPE: "",
    F_ITEM: "",
    lsType:[],
    
  }),
  created() {
     this.createHeader();  
  },
  watch: {
    
  },
  mounted() {    
    
     this.getListCodes();

  },
  computed: {
    user() {
      return this.$store.getters["auth/user"];
    },
    
     
  },
  methods: {

    async getListCodes(){
      const dso = {
        type: "list",
        selpro: "LG_SEL_5010092_0",
        para: [this.user.PK] 
      };
      this.lsType = await this._dsoCall(dso, "select", false);      
      if (this.lsType.length > 0) {
        this.F_TYPE = this.lsType[0].PK;
      }
       
    },

    createHeader(){
      this.headers = [
        // {
        //   dataField: 'NO',
        //   caption: this.$t('no'),
        //   allowEditing: false,
        // },
        {
          dataField: 'ITEM_CODE',
          caption: this.$t('item_code'),
          allowEditing: false,
        },
          {
          dataField: 'ITEM_NAME',
          caption: this.$t('item_name'),
          allowEditing: false,
          
        }
        ,
          {
          dataField: 'TOTAL_QTY',
          caption: this.$t('total_qty'),
          allowEditing: false,
          formatFloat: 0,
          summaryType: 'sum',
        } ,
          {
          dataField: 'AVG_QTY',
          caption: this.$t('average_qty'),
          allowEditing: false,
          formatFloat: 2,
          summaryType: 'avg',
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
            formatFloat: 0,
            summaryType: 'sum',
          });
      }
    }
    
    
  

  },
}
</script>