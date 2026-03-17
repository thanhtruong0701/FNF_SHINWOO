<template>
  <v-container fluid class="px-0 pt-0" v-resize="onResize">
    <v-row align="center" justify="space-between" no-gutters>
      <v-col md="2" sm="2" lg="2" cols="12" class="pt-2 pr-2">
        <v-select :label="$t('input_type')" v-model="lstInput_Type" :items="itemInput_Type" item-text="NAME"
          item-value="CODE" persistent-hint :disabled="isProcessing"></v-select>
      </v-col>
      <v-col md="2" sm="2" lg="2" cols="12" class="pt-2 pr-2">
        <v-text-field dense hide-details :label="$t('method_id')" v-model="txtMethodID" clearable
          :disabled="isProcessing"></v-text-field>
      </v-col>
      <v-col md="2" sm="2" lg="2" cols="12" class="pt-2 pr-2">
     <v-select                        
              :label="$t('active_yn')"    
              v-model="lstActiveYN"                        
              :items="itemActiveYN"
              item-text="NAME"
              item-value="CODE"
              persistent-hint 
              :disabled="isProcessing"                                                                                  
              ></v-select>  
      </v-col>


      <v-col md="4" sm="4" lg="4" cols="12" class="pt-2 pr-2">
        <v-btn icon tile :color="currentTheme" @click="onSearchGridMaster">
          <v-icon>mdi-magnify</v-icon>
        </v-btn>
        <v-btn icon tile :color="currentTheme" :disabled="isProcessing" @click="onAddNew">
          <v-icon>mdi-plus-thick</v-icon>
        </v-btn>
        <v-btn icon tile color="error" :disabled="isProcessing" @click="onDelete">
          <v-icon>mdi-delete</v-icon>
        </v-btn>
        <v-btn icon tile :color="currentTheme" :disabled="isProcessing" @click="confirmSave">
          <v-icon>mdi-content-save</v-icon>
        </v-btn>
      </v-col>
    </v-row>

    <v-row align="center" justify="center">
      <v-col cols="12" class="py-0">
        <v-card outlined tile v-resize="onResize">

           <DataGridView ref="grdMaster"  
            :header="[{  dataField: 'METHOD_ID',  caption: this.$t('method_id'),  width: '150'  , allowEditing: false },
            {  dataField: 'METHOD_NM',  caption: this.$t('method_nm') , allowEditing: true },
            {  dataField: 'METHOD_LNM',  caption: this.$t('method_lnm') , allowEditing: true},
            {  dataField: 'METHOD_FNM',  caption: this.$t('method_fnm') , allowEditing: true},
            {  dataField: 'INPUT_TYPE',  caption: this.$t('input_type') , allowEditing: true , lookup: { dataSource: this.itemInput_type_grid, displayExpr:'NAME', valueExpr: 'CODE' }},
            {  dataField: 'PASS_CONDITION',  caption: this.$t('pass_condition') , allowEditing: true},
            {  dataField: 'SAMPLING_TIMES',  caption: this.$t('sampling_times') , allowEditing: true},
            {  dataField: 'SAMPLING_PASS_TIMES',  caption: this.$t('sampling_pass_times') , allowEditing: true},
            {  dataField: 'FROM_DATE',  caption: this.$t('from_date') , allowEditing: true,  dataType: 'date' },
             {  dataField: 'TO_DATE',  caption: this.$t('to_date') , allowEditing: true,  dataType: 'date' },
              {  dataField: 'ACTIVE_YN',  caption: this.$t('active_yn') , allowEditing: false,  cellTemplate:'checkbox' }]"
            sel_procedure="LG_SEL_9620040_GRID"
            upd_procedure ="LG_UPD_9620040_GRID"
            :filter_paras="[ this.lstInput_Type, this.txtMethodID ,this.lstActiveYN]"
            :max_height="windowHeight * 0.85"
            :update_paras ="['PK','METHOD_ID','METHOD_NM','METHOD_LNM','METHOD_FNM','INPUT_TYPE','PASS_CONDITION','SAMPLING_TIMES','SAMPLING_PASS_TIMES','FROM_DATE','TO_DATE','ACTIVE_YN','RESULT_YN']"
            /> 
            <!-- :auto_load_paras="[ this.lstInput_Type, this.txtMethodID ,this.lstActiveYN]" -->


         
        </v-card>
      </v-col>
    </v-row>


    <confirm-dialog ref="confirm_dialog" @onConfirm="saveGrid"></confirm-dialog>


  </v-container>
</template> 
 
<script>
import { DxDateBox, DxCalendarOptions } from "devextreme-vue/date-box";
import CellGridCheckbox from '@/components/table/CellGridCheckbox';
import CellGridTextField from "@/components/table/CellGridTextField";
import confirmDialog from "@/components/dialog/ConfirmDialog";
import DataGridView from '@/components/control/DataGridView'


export default {
  layout: 'default',
  middleware: 'user',

  components: { 
    employeedialog: () => import("@/components/dialog/EmployeeDialog"),
        DxDateBox,
    DxCalendarOptions, 
    CellGridCheckbox,
    CellGridTextField,
    confirmDialog,
    DataGridView 
  },

  data: () => ({
   lstInput_Type:'',
  itemInput_Type:[],
  txtMethodID:'',
  itemInput_type_grid:[],
   lstActiveYN:'',
    itemActiveYN:[
        { CODE: "",
      NAME: ""
      },
      { CODE: "Y",
      NAME: "Y"
      },
      { CODE: "N",
      NAME: "N"
      }
    ]

  }),
  
  computed: {
   heightGrid() {       
     return this.windowHeight * 0.78

    },
    user() {
      return this.$store.getters["auth/user"];
    }  

  },

  mounted() {   
   this.onFirstCall()
  },

   created() {       
   
  },
   watch: {
      
      
   },

  methods :{

     async onFirstCall()
    {
      const promises = [
        this.itemInput_Type = await this._getCommonCode( 'LG9620040',  (this.user.TCO_COMPANY_PK === null ? '0' : this.user.TCO_COMPANY_PK)  ),
        this.itemInput_type_grid = await this._getCommonCode( 'LG9620040', (this.user.TCO_COMPANY_PK === null ? '0' : this.user.TCO_COMPANY_PK)  )
      
       ] ;  
        this.itemInput_Type.unshift({ CODE:'', NAME:this.$t("select_all", "common") });

        await Promise.all(promises);            
    }  ,

    onAddNew()
        {
         
                this.$refs.grdMaster.addRowStruct({
                       PK:"",
                       METHOD_ID:"",
                       METHOD_NM:"",
                       METHOD_LNM:"",
                       METHOD_FNM:"",
                       INPUT_TYPE:"",
                       PASS_CONDITION:"",
                       SAMPLING_TIMES:"",
                       SAMPLING_PASS_TIMES:"",
                       FROM_DATE:"",
                       TO_DATE:"",
                       ACTIVE_YN:"Y",
                       RESULT_YN:"N"
                      });
          
        },


    onSearchGridMaster()
    {
       this.$refs.grdMaster.loadData()
      
    },
     saveGrid() {       
      this.$refs.grdMaster.saveData()
    },
    
       


    formattedDate() {
     return this.date ? format(this.date, this.curLang.DATE_FORMAT) : ''
    },
      onDelete() {
       this.$refs.grdMaster.deleteRows()
      
      
    },

   
    
    confirmSave() {
     this.$refs.confirm_dialog.showConfirm(this.$t("do_you_want_save"));
    },
    customizeText({ value }){
         return this._formatNumber(value, 2);
    }
    
  }

 


}
</script>
