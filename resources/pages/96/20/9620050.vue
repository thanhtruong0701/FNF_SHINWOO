<template>
  <v-container fluid class="px-0 pt-0">  
    <v-row align="center" justify="space-between" no-gutters>
       <v-col md="2" sm="2" lg="2" cols="12" class="pt-2 pr-2" >
          <v-text-field
              dense
              hide-details
              outlined
              :label="$t('inspection_type')"
              v-model="txtInsType"                 
              clearable
              :disabled="isProcessing"
            ></v-text-field>
                
       </v-col>
      <v-col md="2" sm="2" lg="2" cols="12" class="pt-2 pr-2" >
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
     
      
    <v-col md="4" sm="4" lg="4" cols="12" class="pt-2 pr-2" >
         <v-btn icon tile :color="currentTheme" @click="onSearchGridMaster">
           <v-icon>mdi-magnify</v-icon>                     
          </v-btn>
          <v-btn icon tile :color="currentTheme" :disabled="isProcessing" @click="onAddNew" >
            <v-icon>mdi-plus-thick</v-icon>      
          </v-btn>         
          <v-btn icon  tile  color="error"  :disabled="isProcessing" @click="onDelete"  > 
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
             <DxDataGrid              
              column-resizing-mode="widget"
              :allow-column-resizing="true"
              :data-source="dataList"
              :height="heightGrid"
              :row-alternation-enabled="true"
              :show-borders="true"
              :show-row-lines="true"              
              :no-data-text="$t('no_data', 'common')"
              ref="grdMaster"
              :column-auto-width="true"    
              @init-new-row="initNewRow"
               @row-inserted="rowInserted"
               @row-updated="checkUpdated"    
              @selection-changed="onSelectionGridMaster"  
              dateSerializationFormat="yyyyMMdd"  
              @cellDblClick="onCellDbClickMasterGrid"
              @cellPrepared="OnRowPrepared"      
              @rowClick="selectionChangedDetail"                                                              
            >
                      
               <DxColumn
                data-field="SEQ"
                :allow-editing="false"
                :caption="$t('seq', this._dictformid)"  
                data_type="number"  
                :allow-filtering="false"  ></DxColumn>        

                 <DxColumn
                data-field="INS_ID"
                :allow-editing="true"
                :caption="$t('inspection_type_id', this._dictformid)"    
                :allow-filtering="false"  ></DxColumn>

               <DxColumn
                data-field="INS_NM"
                :allow-editing="true"
                :caption="$t('inspection_type_name', this._dictformid)"    
                :allow-filtering="false"  ></DxColumn>

               <DxColumn
                data-field="INS_LM"
                :allow-editing="true"
                :caption="$t('inspection_type_lname', this._dictformid)"    
                :allow-filtering="false"  ></DxColumn>

               <DxColumn
                data-field="INS_FM"
                :allow-editing="true"
                :caption="$t('inspection_type_fname', this._dictformid)"    
                :allow-filtering="false"  ></DxColumn>

                <DxColumn
                data-field="FROM_DT"
                :allow-editing="true"
                :caption="$t('from', this._dictformid)"  
                data-type="date"
                :format="curLang.DATE_FORMAT"
                :allow-filtering="true"  ></DxColumn>

               <DxColumn
                data-field="TO_DT"
                :allow-editing="true"
                :caption="$t('to', this._dictformid)"    
                data-type="date"
                :format="curLang.DATE_FORMAT"
                :allow-filtering="true"  ></DxColumn>

               <DxColumn
               cell-template="tmpActive" 
                data-field="ACTIVE_YN"
                :allow-editing="true"
                :caption="$t('active', this._dictformid)"    
                :allow-filtering="false"  ></DxColumn>
                           
                <template #tmpActive="{ data }">
                  <input
                              type="checkbox"                
                              :checked="data.value === 'Y' ? true : false"
                              @change="valueChanged($event, data.column.dataField, data.data)"
                            />           
                  </template>
            
                 <DxColumn
                data-field="MNG_EMP"
                :allow-editing="false"
                :caption="$t('manager_emp', this._dictformid)"                   
                :allow-filtering="true"  ></DxColumn>

                 <DxColumn
                data-field="CHARGER_EMP"
                :allow-editing="false"
                :caption="$t('charger_emp', this._dictformid)"                   
                :allow-filtering="true"  ></DxColumn>
   
               <DxSelection mode="single"    />
              <DxEditing mode="cell" start-edit-action="dblClick" :allow-updating="true" />                                                                                                                                                                                                                                                                                                                             
               <DxFilterRow  :visible="true"   />            
            </DxDataGrid>
          </v-card>
              </v-col>
            </v-row> 

  <v-row align="center" justify="center">
    <v-col md="8" sm="8" lg="8" cols="12" class="pt-2 pr-2" >  </v-col>
   <v-col md="4" sm="4" lg="4" cols="12" class="pt-2 pr-2" >   
          <v-btn icon tile :color="currentTheme" :disabled="isProcessing" @click="onAddNewDT" >
            <v-icon>mdi-plus-thick</v-icon>      
          </v-btn>         
          <v-btn icon  tile  color="error"  :disabled="isProcessing" @click="onDeleteDT"  > 
             <v-icon>mdi-delete</v-icon>
           </v-btn>
         <v-btn icon tile :color="currentTheme" :disabled="isProcessing" @click="confirmSaveDT">
                  <v-icon>mdi-content-save</v-icon>
                </v-btn>
      </v-col>               
    </v-row>            

      <v-row align="center" justify="center">
              <v-col cols="12" class="py-0">
                <v-card outlined tile v-resize="onResize">
             <DxDataGrid              
              column-resizing-mode="widget"
              :allow-column-resizing="true"
              :data-source="dataListDT"
              :height="heightGridDT"
              :row-alternation-enabled="true"
              :show-borders="true"
              :show-row-lines="true"              
              :no-data-text="$t('no_data', 'common')"
              ref="grdDetail"
              :column-auto-width="true"    
              @init-new-row="initNewRowDT"
               @row-inserted="rowInsertedDT"
               @row-updated="checkUpdatedDT"    
              @selection-changed="onSelectionGridMasterDT"  
              dateSerializationFormat="yyyyMMdd"  
              @cellDblClick="onCellDbClickMasterGridDT"
              @cellPrepared="OnRowPreparedDT"      
              @rowClick="selectionChangedDetailDT"                                                              
            >
                      
               <DxColumn
                data-field="SEQ"
                :allow-editing="false"
                :caption="$t('seq', this._dictformid)"  
                data_type="number"  
                :allow-filtering="false"  ></DxColumn>   

                <DxColumn                
                data-field="MANAGER_NAME"
                :allow-editing="false"
                :caption="$t('manager_emp', this._dictformid)"                   
                :allow-filtering="true"  ></DxColumn>

                 <DxColumn
                data-field="CHARGER_NAME"
                :allow-editing="false"
                :caption="$t('charger_emp', this._dictformid)"                   
                :allow-filtering="true"  ></DxColumn>     

             

                <DxColumn
                data-field="FROM_DT"
                :allow-editing="true"
                :caption="$t('from', this._dictformid)"  
                data-type="date"
                :format="curLang.DATE_FORMAT"
                :allow-filtering="true"  ></DxColumn>

               <DxColumn
                data-field="TO_DT"
                :allow-editing="true"
                :caption="$t('to', this._dictformid)"    
                data-type="date"
                :format="curLang.DATE_FORMAT"
                :allow-filtering="true"  ></DxColumn>

               <DxColumn
               cell-template="tmpActiveDT" 
                data-field="ACTIVE_YN"
                :allow-editing="true"
                :caption="$t('active', this._dictformid)"    
                :allow-filtering="false"  ></DxColumn>
                           
                <template #tmpActiveDT="{ data }">
                  <input
                              type="checkbox"                                              
                              :checked="data.value === 'Y' ? true : false"
                              @change="valueChangedDT($event, data.column.dataField, data.data)"
                            />           
                  </template>
            
        
   
               <DxSelection mode="single"    />
              <DxEditing mode="cell" start-edit-action="dblClick" :allow-updating="true" />                                                                                                                                                                                                                                                                                                                             
               <DxFilterRow  :visible="true"   />            
            </DxDataGrid>
          </v-card>
              </v-col>
            </v-row>             
           

<confirm-dialog ref="confirm_dialog" @onConfirm="saveGrid"></confirm-dialog>
<confirm-dialog ref="confirm_dialog_dt" @onConfirm="saveGridDT"></confirm-dialog>

<EmployeeDialog ref="managerDialog" @callBackData="mappingMng"></EmployeeDialog>
<EmployeeDialog ref="chargerDialog" @callBackData="mappingCharger"></EmployeeDialog>

  </v-container>  
</template> 
 
<script>
import { DxDateBox, DxCalendarOptions } from "devextreme-vue/date-box";
import CellGridCheckbox from '@/components/table/CellGridCheckbox';
import CellGridTextField from "@/components/table/CellGridTextField";
import confirmDialog from "@/components/dialog/ConfirmDialog";
import EmployeeDialog from "@/components/dialog/EmployeeDialog";


export default {
  layout: 'default',
  middleware: 'user',

  components: {     
        DxDateBox,
    DxCalendarOptions, 
    CellGridCheckbox,
    CellGridTextField,
    confirmDialog,
    EmployeeDialog
  },

  data: () => ({  
    txtInsType:'',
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
    ],

    dataList:[],  
    currentSelectedRowKeys_M:[],
    currentDeselectedRowKeys_M:[],
    allSelectedRowKeys_M:[],
    allSelectedRowsData_M:[],    
    selectedItemKeys_M:[],
    selectedRow_M:[],
    rowIndex_grid_m :"",
    selectedItemKeys: [],
    selectedItemKeysDT:[],
    dataListDT:[],
    ins_obj_pk:'',
   currentSelectedRowKeys_DT :[],
   currentDeselectedRowKeys_DT :[],
   allSelectedRowKeys_DT :[],
   allSelectedRowsData_DT :[],     
   selectedRow_DT  :[],   
   rowIndex_grid_dt:'',
   isNewDT : false
  }),
  
  computed: {
   heightGrid() {       
     return this.windowHeight * 0.28
    },
    heightGridDT() {       
     return this.windowHeight * 0.48
    },
    user() {
      return this.$store.getters["auth/user"];
    }  

  },

  mounted() {   
   
  },

   created() {       
   
  },
   watch: {
      
      
   },

  methods :{

     async onFirstCall()
    {
      const promises = [
        this.itemInput_Type = await this._getCommonCode( 'LG9620040',  this.user.TCO_COMPANY_PK  ),
        this.itemInput_type_grid = await this._getCommonCode( 'LG9620040',  this.user.TCO_COMPANY_PK  )
      
       ] ;  
        this.itemInput_Type.unshift({ CODE:'', NAME:this.$t("select_all", "common") });

        await Promise.all(promises);            
    }  ,

    onAddNew()
        {
          this.$refs.grdMaster.instance.addRow()
        },

    onAddNewDT()
        {          
            if(this.ins_obj_pk == "")
            {
                this.showNotification("error", this.$t("plese select master row"), "", 10000);
                return;
            }
          this.isNewDT = true
          this.$refs.grdDetail.instance.addRow()
        },        

      

    async getDataMaster(paramsData) {
      const dso = {
        type: "grid",
        selpro: "LG_SEL_9620050_GRID",
        para: paramsData
      };
      this.dataList = await this._dsoCall(dso, "select", false);
    },

    async getDataDetail(paramsData) {
      const dso = {
        type: "grid",
        selpro: "LG_SEL_9620050_GRID_2",
        para: paramsData
      };
      this.dataListDT = await this._dsoCall(dso, "select", false);
    },

    onSearchGridMaster()
    {
      let param = [
      this.txtInsType,
      this.lstActiveYN
      ]
      this.getDataMaster(param)
      
    },
    async saveGrid() {       
    let param = [
        this.txtInsType,
        this.lstActiveYN     
      ]

      const dso = {
        type: "grid",
        selpro: "LG_SEL_9620050_GRID",
        updpro: "LG_UPD_9620050_GRID",
        para: param,
        elname: [
          "_rowstatus",
          "PK",
          "INS_TYPEGRP",
          "INS_TYPE",
          "INS_ID",
          "INS_NM",
          "INS_LM",
          "INS_FM",
          "MAP_PK",
          "PARENT_PK",
          "PRIORITY_NO",
          "FROM_DT",
          "TO_DT",
          "ACTIVE_YN"
        ],
        data: this.dataList
      }; 
       const result = await this._dsoCall(dso, "update", true);   
      if (result) {
        this.dataList = result;
      }
      this.selectedItemKeys = [];
    },

 async saveGridDT() {       
    let param = [
        this.ins_obj_pk 
      ]

      const dso = {
        type: "grid",
        selpro: "LG_SEL_9620050_GRID_2",
        updpro: "LG_UPD_9620050_GRID_2",
        para: param,
        elname: [
          "_rowstatus",
         "PK"
      ,"INS_OBJ_PK"
      ,"MANAGER_PK"
      ,"CHARGER_PK"
      ,"FROM_DT"
      ,"TO_DT"
      ,"ACTIVE_YN"
        ],
        data: this.dataListDT
      }; 
       const result = await this._dsoCall(dso, "update", true);   
      if (result) {
        this.dataListDT = result;
      }
      this.selectedItemKeysDT = [];
    },


    onSelectionGridMaster(e)
    {
            this.currentSelectedRowKeys_M = e.currentSelectedRowKeys;
            this.currentDeselectedRowKeys_M = e.currentDeselectedRowKeys;
            this.allSelectedRowKeys_M = e.selectedRowKeys;
            this.allSelectedRowsData_M = e.selectedRowsData;           
            // this.selectedItemKeys_M = e.selectedRowKeys;
                       
             this.selectedRow_M = e.selectedRowsData;
    },

    onSelectionGridMasterDT(e)
    {
            this.currentSelectedRowKeys_DT = e.currentSelectedRowKeys;
            this.currentDeselectedRowKeys_DT = e.currentDeselectedRowKeys;
            this.allSelectedRowKeys_DT = e.selectedRowKeys;
            this.allSelectedRowsData_DT = e.selectedRowsData;           
                      
             this.selectedRow_DT = e.selectedRowsData;
    },

     checkUpdated(e) {      
      if (e.data._rowstatus !== "i") {
          e.data._rowstatus = "u";
        }
    }, 

    checkUpdatedDT(e) {      
      if (e.data._rowstatus !== "i") {
          e.data._rowstatus = "u";
        }
    }, 
  

    OnRowPrepared(e)
    {      
  
      if(e.rowType === "header")
      {           
        e.cellElement.style.textAlign = 'center'
      }           
                                          
  },

   OnRowPreparedDT(e)
    {      
  
      if(e.rowType === "header")
      {           
        e.cellElement.style.textAlign = 'center'
      }           
                                          
  },

       onCellDbClickMasterGrid(item)
    {            
       
    },
       
    onCellDbClickMasterGridDT(item)
    {       
        if( this.isNewDT == true)
        {
          this.isNewDT = false
          return
        }

        if(item.column.dataField == "MANAGER_NAME")
        {
           this.rowIndex_grid_dt = item.rowIndex         
          this.openMngDialog()         
        }

        if(item.column.dataField == "CHARGER_NAME")
        {
           this.rowIndex_grid_dt = item.rowIndex         
          this.openChargerDialog()         
        }
    },

   openMngDialog() {        
      this.$refs.managerDialog.dialogIsShow = true;      
    },
  
   openChargerDialog() {          
      this.$refs.chargerDialog.dialogIsShow = true;      
    },

    formattedDate() {
     return this.date ? format(this.date, this.curLang.DATE_FORMAT) : ''
    },

    initNewRow(e) {
      e.data._rowstatus = "i";
      e.data.ACTIVE_YN = "Y";
      this.ins_obj_pk = "";

    },

     initNewRowDT(e) {      
      e.data._rowstatus = "i";
      e.data.INS_OBJ_PK = this.ins_obj_pk;
      e.data.ACTIVE_YN = "Y";


    },

    rowInserted(e) {
      this.dataList.unshift(e.data);
      this.dataList.pop();
    },

      rowInsertedDT(e) {       
       
      this.dataListDT.unshift(e.data);
      this.dataListDT.pop();
    },

  valueChanged(e, colName, data) {
      const newValue = e.srcElement.checked ? "Y" : "N";
      this.changeValue(newValue, colName, data.PK, true);
    },

    
    valueChangedDT(e, colName, data) {
      const newValue = e.srcElement.checked ? "Y" : "N";
      this.changeValueDT(newValue, colName, data.PK, true);
    },

    changeValueDT(value, key, pk, isModified) {     
      this.dataListDT.map((item, index) => {
        if (item.PK === pk) {
          this.$set(item, key, value);
          if (isModified && item.PK && item._rowstatus != "i") {
            item._rowstatus = "u";
          }
        }
      });
    },

    changeValue(value, key, pk, isModified) {     
      this.dataList.map((item, index) => {
        if (item.PK === pk) {
          this.$set(item, key, value);
          if (isModified && item.PK && item._rowstatus != "i") {
            item._rowstatus = "u";
          }
        }
      });
    },

    

    setMarkedDeleteRowColor(isMarked, idx) {
      if (isMarked) {
        this.$refs.grdMaster.instance.getRowElement(
          idx
        )[0].style.backgroundColor = "#ff5252";
        this.dataList[idx]._rowstatus = "d";
      } else {
        this.$refs.grdMaster.instance.getRowElement(
          idx
        )[0].style.backgroundColor = "";
        this.dataList[idx]._rowstatus = "";
      }
    },

      
    
      onDelete() {
      if (!this.selectedItemKeys) {
        return;
      }
      this.setMarkedDeleteRowColor(true, this.selectedItemKeys.rowIndex);
    },

    setMarkedDeleteRowColorDT(isMarked, idx) {
      if (isMarked) {
        this.$refs.grdDetail.instance.getRowElement(
          idx
        )[0].style.backgroundColor = "#ff5252";
        this.dataListDT[idx]._rowstatus = "d";
      } else {
        this.$refs.grdDetail.instance.getRowElement(
          idx
        )[0].style.backgroundColor = "";
        this.dataListDT[idx]._rowstatus = "";
      }
    },

     onDeleteDT() {
      if (!this.selectedItemKeysDT) {
        return;
      }
      this.setMarkedDeleteRowColorDT(true, this.selectedItemKeysDT.rowIndex);
    },

    

    selectionChangedDetail(e) {
      this.selectedItemKeys = e;
      this.ins_obj_pk = e.data.PK
      this.getDataDetail([e.data.PK])

    },

     selectionChangedDetailDT(e) {
      this.selectedItemKeysDT = e;    

    },
    
    confirmSave() {
     this.$refs.confirm_dialog.showConfirm(this.$t("do_you_want_save"));
    },

    confirmSaveDT() {
     this.$refs.confirm_dialog_dt.showConfirm(this.$t("do_you_want_save"));
    },

      mappingMng(item)
    {         
      let tmpArray = [
        {
          MANAGER_PK : '',
          MANAGER_NAME : '' 
        }
      ]
      this.dataListDT[this.rowIndex_grid_dt].MANAGER_PK = item.PK
      this.dataListDT[this.rowIndex_grid_dt].MANAGER_NAME = item.FULL_NAME
       if (this.dataListDT[this.rowIndex_grid_dt]._rowstatus !== "i") {
           this.dataListDT[this.rowIndex_grid_dt]._rowstatus = "u"
        }
        this.$refs.grdDetail.instance.refresh()
     
      this.rowIndex_grid_dt = ""
  
    },
 
     mappingCharger(item)
    {     
      this.dataListDT[this.rowIndex_grid_dt].CHARGER_PK = item.PK
      this.dataListDT[this.rowIndex_grid_dt].CHARGER_NAME = item.FULL_NAME
      if (this.dataListDT[this.rowIndex_grid_dt]._rowstatus !== "i") {
           this.dataListDT[this.rowIndex_grid_dt]._rowstatus = "u"
        }
        this.$refs.grdDetail.instance.refresh()

      this.rowIndex_grid_dt = ""
  
    }

    
    
  }

 


}
</script>
