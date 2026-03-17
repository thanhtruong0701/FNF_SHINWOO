<template>
    <v-container fluid v-resize="onResize">
    <v-row class="pt-1" dense>
        
        <v-col md="2">
            <BaseInput v-model="F_ITEM_CODE" :label="$t('item_code')" />
        </v-col>
        <v-spacer></v-spacer>
       
           
        
                <BaseButton icon_type="search" :btn_text="$t('search')" @onclick="loadData()" />
                <BaseButton icon_type="print" :btn_text="$t('print')" @onclick="report()" />
        
      
    </v-row>
    <v-row class="pt-1" dense>
        <v-col cols="12">
              <DataGridView
               
                ref="grdMaster"
                sel_procedure="LG_SEL_4030043"
                :auto_load="false"
                :per_height="100"
                :filter_paras="[
                  F_ITEM_CODE,
                ]"
                
               
              
               
                :header="[
                 {
                    dataField: 'ITEM_CODE',
                    caption: this.$t('item_code'),
                    allowEditing: false,
                    },
                     {
                    dataField: 'ITEM_TYPE',
                    caption: this.$t('item_type'),
                    allowEditing: false,
                    },
                     {
                    dataField: 'ITEM_NAME',
                    caption: this.$t('item_name'),
                    allowEditing: false,
                    },
                     {
                    dataField: 'SPEC',
                    caption: this.$t('spec'),
                    allowEditing: false,
                    },
                     {
                    dataField: 'BOM',
                    caption: this.$t('bom'),
                    allowEditing: false,
                    summaryType: 'sum',
                     formatFloat: 5,
                    },
                     {
                    dataField: 'SUPPLIER_NM',
                    caption: this.$t('supplier'),
                    allowEditing: false,
                    },
                    ]"
              />
            </v-col>
    </v-row>
    <AlertDialog ref="alertDialog" />
    </v-container>
</template>
<script>

import ExcelJS from "exceljs";
import saveAs from "file-saver";
import AlertDialog from "@/components/dialog/AlertDialog";

export default {
  layout: "default",
  middleware: "user",

  components: {
   AlertDialog
  },
  data: () => ({
    seft: this,
    headers:[],
    F_ITEM_CODE: "",
    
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
      
    },
    loadData(){
      if(this.F_ITEM_CODE.length < 4){
          this.$refs.alertDialog.showAlert(
          "warning",
          "warning",
          this.$t("please_input_item_code"));
          return;
          
      }else{
        this.$refs.grdMaster.loadData();
      }
      
    },
    report(){
      let seft = this;
      // this.$refs.grdMaster.exportToExcelDefault()
      const workbook = new ExcelJS.Workbook();
      const worksheet =  workbook.addWorksheet(this.$t('material_use_status'))

      
      this.$refs.grdMaster.exportGridToExcel(
        {
          worksheet : worksheet,
          startRow : 4,
          startColumn: 1,
          showTime: false,
          completed: function(data){
            
              const headerRow = worksheet.getRow(2);
              headerRow.height = 30;
               worksheet.mergeCells(
                  2,
                  1,
                  2,
                 data.EndColumn
                );

                headerRow.getCell(1).value = seft.$t('material_use_status');
                headerRow.getCell(1).font = { name: "Times New Roman", size: 22 };
                headerRow.getCell(1).alignment = { horizontal: "center" };

               const row0 = seft.$refs.grdMaster.getDataSource()[0];
               const rowItem  = worksheet.getRow(3);
               rowItem.getCell(1).value = seft.$t('item_code');
               rowItem.getCell(2).value = row0.SEACH_CODE;
               rowItem.getCell(3).value = seft.$t('item_name');
               rowItem.getCell(4).value = row0.SEARCH_NAME;


              workbook.xlsx.writeBuffer().then(function(buffer) {
                  saveAs(  new Blob([buffer], {  type: "application/octet-stream", }),
                    seft.$t('material_use_status').replace(/\s+/g, "_") +
                     
                      ".xlsx"
                   );
              });
             

          },

        }

      );
    }
    
    
  

  },
}
</script>