<template>
  <v-container fluid class="px-0 pt-0" v-resize="onResize">
    <v-row no-gutters>
      <v-col cols="12" class="pa-1">        
        <v-row  class="pt-0">
          <v-col cols="12">
            <v-card class="pa-2 pt-0">
              <v-row align="center" justify="space-between" class="pt-0">
                <v-col md="3" class="pt-0">
                <v-select
                    id="lstCompany1"
                    v-model="tab01.Company"
                    :label="$t('company')"
                    :items="dataList.lstCompany1"
                    item-value="PK"
                    item-text="TEXT"
                    dense
                    cache-items
                    hide-details
                />
                </v-col>               
                <v-col md="2" class="pt-0">
                        <date-control type='months' :value="dtMFrom" @returnValue="dtMFrom = $event" :label="$t('month_from')"  >
                        </date-control>
                </v-col>  
                <v-col md="2" class="pt-0">
                        <date-control type='months' :value="dtMTo" @returnValue="dtMTo = $event"  :label="$t('month_to')" >
                        </date-control>
                </v-col>    
                <v-col md="1" class="pt-0">                   
                        <v-btn
                          icon
                          tile
                          dark
                          :color="currentTheme"
                          :disabled="isProcessing"
                          @click="onClickButton('btnSearch01')"
                        >
                        <v-icon>mdi-magnify</v-icon>
                        </v-btn>                 
                </v-col>      
                 <v-col md="2" class="pt-0">
                        <date-control type='months' :value="dtMFrom2" @returnValue="dtMFrom2 = $event" :label="$t('min_date')"  :disabled="true" >
                        </date-control>
                </v-col>  
                <v-col md="2" class="pt-0">
                        <date-control type='months' :value="dtMTo2" @returnValue="dtMTo2 = $event"  :label="$t('max_date')" :disabled="true" >
                        </date-control>
                </v-col>  
              </v-row>
             
              <v-row no-gutters>
                <v-col cols="12">
                  <v-card class="pa-2 pt-0">
                    <v-row align="center" justify="space-between" class="pt-0">
                      <v-col cols="12" class="pt-0">
                        <DataGridView ref="dataGrid" column-resizing-mode="widget" :auto_load="false" select_mode="MultipleHideBox" :max_height="this.windowHeight - 250" :header="dataList.headerGrid" 
                          sel_procedure="LG_SEL_9020030_1" :filter_paras="[this.dtMFrom, this.dtMTo, this.tab01.Company]"  
                          @onRowPrepared = "onRowPreparedGrid"
                           />                     
                      </v-col>
                    </v-row>
                  </v-card>                            
                </v-col>
              </v-row>  
            </v-card>                       
          </v-col>
        </v-row>
      </v-col>
    </v-row>     
    <confirm-dialog ref="confirmDialog" @onConfirm="onClickButton('btnAgreeCF')"></confirm-dialog>
    <alert-dialog ref="alertDialog"></alert-dialog>
    
  </v-container>
</template>

<script>
import CellGridTextField from "@/components/table/CellGridTextField";
import CellGridSelect from "@/components/table/CellGridSelect";
import CellGridCheckbox from "@/components/table/CellGridCheckbox";
import CellGridDatePicker from "@/components/table/CellGridDatePicker";
import ConfirmDialog from "@/components/dialog/ConfirmDialog";
import AlertDialog from "@/components/dialog/AlertDialog";
import DateControlPicker from '@/components/control/DateControl';
import DataGridView from "@/components/control/DataGridView";
export default {
  layout: "default",
  middleware: "user",
  
  components: {

    'date-control': DateControlPicker,
    CellGridTextField,
    CellGridSelect,
    CellGridCheckbox,
    CellGridDatePicker,
    ConfirmDialog,
    AlertDialog,
    DataGridView
  },
  data: () => ({
    dtMFrom:  "" ,
    dtMTo: "",
    dtDateFrom:"",
    dtDateTo:"",
    dtYFrom:"",
    dtYTo:"",
    dtWFrom:"",
    dtWTo:"",
    dataList: {
      headerGrid: [],
      lstCompany1: [],      
      selectList:[],
      lstDefData: [], 
      selectedDatas:[]      
    },
    isShowMess: "N",
    selectedTab: "1",

    tab01: {      
      Company: "",    
      po_type: ""      
    },

    model_Adj: {
      item_search01: "",
      chkCheckAll1: false
    },
    dataGrid1: [],
    dataGrid2: [],
    dataGrid3: [],
    lstHeader01:[],
    limitHeight01: 0,
    limitHeight02: 0,
    objClick: "",
    cellDblClickgrdDetail01: {},



    rowMergeIdx:0,
    mergecolumn:["ROW_NM", "TYPES"],
    mergeList:{},
  }),
  created() {
    /*TODO: */
   this.getCompany([this.user.PK]);
   this.limitHeight();
   this.initView();
  },

 watch: {   
   "tab01.Company"(value) {
      this.getCloseDate();
    }
   },
 
  mounted() {
    /*TODO: */
    this.dtMFrom = new Date().toISOString().substr(0, 4) + "01" ;
  },
  computed: {
    user() {
      return this.$store.getters["auth/user"];
    },
    
  },
  methods: {
    
    limitHeight() {
      this.limitHeight01 =  this.windowHeight - 250;
      this.limitHeight02 =  this.windowHeight - 250;
    },
    onSelectionChanged({selectedRowKeys, selectedRowsData }) {
        this.selectList = selectedRowKeys;
        this.selectedDatas = selectedRowsData;
      },
    
    valueChanged(e, colName, data) {        
        const newValue = e.value ? 'Y' : 'N'
        this.changeValue(newValue, colName, data.PK, true)
      },

    changeValue(value, key, pk, isModified) {
        this.dataGrid1.map((item, index) => {
          if(item.PK === pk) {
            this.$set(item, key, value)
            if(isModified && item.PK && item._rowstatus != 'i') {
              item._rowstatus = "u";
            }
          }
        })
      },

    processHeader() {
                this.dataList.headerGrid = [{
                    dataField: "ITEM_CODE",
                    caption: this.$t("grd1_item_code"),
                    allowEditing: false,
                    allowMerge: true,
                    fixed: true,
                 }, {
                    dataField: "ITEM_NAME",
                    caption: this.$t("grd1_mat"),
                    allowEditing: false,   
                    allowMerge: true
                }, {
                    dataField: "TYPES",
                    caption: this.$t("grd1_type"),
                    allowEditing: false,
                    fixed: true,               
                },{
                    dataField: "ISTOTAL",
                    caption: this.$t("istotal"),
                    allowEditing: false,
                    visible:false
                },  ];
                let fieldCaption = "";
                let fieldName = "";
                let next = 0;
                let i = 1;
                while (next == 0)
                {
                  try
                  {
                    fieldName = "C" + i.toString().padStart(3, '0');
                    fieldCaption = this.lstHeader01[0][fieldName];                                        
                    if (this.hasValue(fieldCaption))
                    {
                      this.dataList.headerGrid.push(this.pushColumn(fieldName, fieldCaption));                        
                    }
                    else
                    {
                      next = 1;
                    }
                    i = i + 1;
                  }
                  catch
                  {
                    next = 1;
                  }
                }
              
              this.$refs.dataGrid.reRender();  
              this.$refs.dataGrid.loadData();
      },   
       pushColumn(fieldName, fieldCaption) {
                let col;
                col = {
                        dataField: fieldName,
                        caption: fieldCaption,
                        allowEditing: false,
                        dataType: 'number',
                        formatFloat: 2                      
                    };
              
                return col;
            },

    initView() {
                this.dataList.headerGrid = [{
                     dataField: "ITEM_CODE",
                    caption: this.$t("grd1_item_code"),
                    allowEditing: false,
                    allowMerge: true,
                    fixed: true,
                 }, {
                    dataField: "ITEM_NAME",
                    caption: this.$t("grd1_mat"),
                    allowEditing: false,   
                    allowMerge: true
                }, {
                    dataField: "TYPES",
                    caption: this.$t("grd1_type"),
                    allowEditing: false,
                    fixed: true,               
                },{
                    dataField: "ISTOTAL",
                    caption: this.$t("istotal"),
                    allowEditing: false,
                    visible:false
                },  ];
            },

    onClickButton(obj) {
      switch (obj) {      
        case "btnSearch01":
            this.getHeader01([this.tab01.Company,this.dtMFrom, this.dtMTo ]);
           // this.getDataGrid01([this.dtMFrom, this.dtMTo, this.tab01.Company]);
            
        break; 
          
      }
    },
  
    onRowPreparedGrid(e) {      
      if(e.rowType === "data") {
        if(e.data.ISTOTAL === 1) {
          e.rowElement.style.fontWeight = "bold"
          e.rowElement.style.background = "#FFECD9";
        }
      }  
    },
    onRowPrepared2({ data, rowElement, rowType }) {      
      if(rowType === "data") {
        if(data.ISTOTAL === 1) {
          rowElement.style.fontWeight = "bold"
          rowElement.style.background = "#FFECD9";
        }
      }
    },
    getCompany(paramsData) {      
      this.isProcessing = true     
      this.$axios.$post("dso/callproc", { proc: "sys_sel_list_company", para: paramsData })
        .then((res) => {
          if(res.data && res.data.length) {
            this.dataList.lstCompany1 = res.data;
            if (this.dataList.lstCompany1.length > 0) {
            this.tab01.Company = this.dataList.lstCompany1[0]["PK"];
            //this.onChangeField("lstCompany1");
          }
          } else {
            this.dataList.lstCompany1 = []
          }                        
        })
        .catch((e) => {
          this.showNotification('danger', this.$t('error_occurs'), e.message)
        })
        .then(() => {
         this.isProcessing = false
        })             
    },   
    getHeader01(paramsData) {      
      //this.isProcessing = true              
      this.$axios.$post("dso/callproc", { proc: "LG_PRO_9020030_1", para: paramsData })
        .then((res) => {
          if(res.data && res.data.length) {
            this.lstHeader01 = res.data;
            console.log( this.lstHeader01, 'bon');
            this.processHeader();
          }                        
        })
        .catch((e) => {
          this.showNotification('danger', this.$t('error_occurs'), e.message)
        })
        .then(() => {
        // this.isProcessing = false
        })             
    }, 
   
   
    getDataGrid01(paramsData) {      
      //this.isProcessing = true              
      this.$axios.$post("dso/callproc", { proc: "LG_SEL_9020030_1", para: paramsData })
        .then((res) => {
          if(res.data && res.data.length) {
            this.dataGrid1 = res.data;   
            
            
            if(this.mergecolumn) {
              this.mergeList = {};
              for(let i =0; i<this.mergecolumn.length; i ++) {
                this.mergeList[this.mergecolumn[i]] = new Array();
                
              }
              this.rowMergeIdx=0;
              this.buildMerge(this.dataGrid1, 0);
            }

          } 
          else
          {
            this.dataGrid1 = [];
          }                       
        })
        .catch((e) => {
          this.showNotification('danger', this.$t('error_occurs'), e.message)
        })
        .then(() => {
        // this.isProcessing = false
        })             
    }, 
   
                 
        
    hasValue(value) {
      if (typeof value == "number") return true;
      else if (value == null || value == undefined || value == "null")
        return false;

      if (typeof value == "object") {
        for (var i = 0; i < value.length; i++) {
          if (value[i] == null || value[i] == undefined || value[i] == "null") {
            return false;
          }
        }
      } else if (typeof value == "string") {
        if (value == null || value == undefined || value == "null") {
          return false;
        }
      }
      return true;
    },
   
     async getCloseDate() {
      const dso = {
        type: "list",
        selpro: "LG_SEL_9020030_DATE",
        para: [this.tab01.Company]
      };
      const result = await this._dsoCall(dso, "select", false);
      if (result) {
         this.dtMFrom = result[0].FROM_MONTH;
         this.dtMTo = result[0].TO_MONTH;
         this.dtMFrom2 = result[0].MIN_MONTH;
         this.dtMTo2 = result[0].MAX_MONTH;
      }
    },

    buildMerge(datas, idxColumn) {
        if(idxColumn >= this.mergecolumn.length) {
          for(let i = 0; i< datas.length; i++) {
            this.rowMergeIdx++;
          }
        } else {
          let uniqueGroup = Array.from( new Set(   Array.from( datas, x => x[  this.mergecolumn[idxColumn]  ] )    ) );
          for( let i = 0; i < uniqueGroup.length; i++ ) {

                let uniqueGroupDatas = datas.filter( x =>  x[  this.mergecolumn[idxColumn]  ] === uniqueGroup[i]  );

                let startMerge = this.rowMergeIdx;
                this.buildMerge(uniqueGroupDatas,  idxColumn + 1);
                let endMerge = this.rowMergeIdx - 1;

                this.mergeList[this.mergecolumn[idxColumn]].push({  start: startMerge, end: endMerge, rowspan: (endMerge - startMerge + 1)  }  );
            }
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
