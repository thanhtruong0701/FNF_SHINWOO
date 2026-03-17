<template>
<v-row no-gutters>
  <v-col md="4" sm="12">
    <v-container fluid class="py-0 my-0">
      <v-row no-gutters>
        <v-col md="12" sm="12">
          <!-- Search Panel -->
          <v-row align="center" justify="center">
            <v-col md="12" sm="12">
              <v-card tile>
                <v-container fluid class="py-0 my-0">
                  <v-row align="center" justify="space-between">
                    <v-col md="12" sm="12">
                      <v-select dense cache-items hide-details item-value="CODE" item-text="NAME" :label="$t('wh_type')" :items="whTypeList" v-model="inputWHType"></v-select>
                    </v-col>
                  </v-row>
                  <v-row align="center" justify="space-between">
                    <v-col md="12" sm="12">
                      <v-text-field clearable dense hide-details :label="$t('wh_name')" v-model="inputWHName"></v-text-field>
                    </v-col>
                  </v-row>
                  <v-row align="center" justify="space-between">
                    <v-col md="12" sm="12" class="text-right">
                      <v-btn class="btn" tile dark :color="currentTheme" @click="onClick('btnSearch')">
                        <v-icon>mdi-magnify</v-icon>
                      </v-btn>
                    </v-col>
                  </v-row>
                </v-container>
              </v-card>
            </v-col>
          </v-row>
          <!-- Data Table -->
          <v-row align="center" justify="center">
            <v-col md="12" sm="12" class="p-5">
              <DataGridView
              ref="grdMaster"
              :max_height="limitHeightMaster"             
              sel_procedure="LG_SEL_8050040_M"
              upd_procedure=""
               @cellClick="selectionChangedMaster"
              :filter_paras="[
                inputWHType, inputWHName
              ]"
              :header="headerListMaster"
              
               />                          
            </v-col>
          </v-row>
        </v-col>
      </v-row>
    </v-container>
  </v-col>

  <v-col md="8" sm="12">
    <v-container fluid class="py-0 my-0">
      <v-row no-gutters>
        <v-col md="12" sm="12">
          <!-- Search Panel -->
          <v-row align="center" justify="center">
            <v-col md="12" sm="12">
              <v-card tile>
                <v-container fluid class="py-0 my-0">
                  <v-row align="center" justify="center">
                    <v-col md="8" sm="12">
                      <span class="red--text lighten-1">{{warehouse}}</span>
                    </v-col>
                    <v-col md="4" sm="12" class="text-right">
                      <v-btn icon tile color="success" :disabled="isProcessing" @click="onClick('btnAddNew')">
                        <v-icon>mdi-plus-thick</v-icon>
                      </v-btn>
                      <v-btn icon tile color="error" :disabled="isProcessing" @click="onClick('btnDelete')">
                        <v-icon>mdi-delete</v-icon>
                      </v-btn>
                      <v-btn icon tile :color="currentTheme" :disabled="isProcessing" @click="onClick('btnSave')">
                        <v-icon>mdi-content-save</v-icon>
                      </v-btn>
                    </v-col>
                  </v-row>
                </v-container>
              </v-card>
            </v-col>
          </v-row>
          <!-- Data Table -->
          <v-row align="center" justify="center">
            <v-col md="12" sm="12">
              <DataGridView
                ref="grdDetail01"
                :max_height="limitHeightDetail"               
                sel_procedure="LG_SEL_8050040_D"
                upd_procedure="LG_UPD_8050040_D"
                :filter_paras="[
                  this.WH_PK,
                ]"
                :update_paras="[
                    'PK','TLG_IN_WH_PK','LOC_ID','LOC_NAME',
                    'ROW_NO','STAIR_NO','LOC_ID_MAP','STORE_QTY',
                    'USE_YN','LOC_TYPE','DESCRIPTION',
                ]"    
              :header="headerListDetail"                       
              
               />                
            </v-col>
          </v-row>
        </v-col>
      </v-row>
      <alert-dialog ref="alertDialog" />
    </v-container>
  </v-col>
</v-row>

</template>

<script>
import AlertDialog from '@/components/dialog/AlertDialog';

export default {
  components: {
    AlertDialog
  },

  data: () => ({
    lstLocIdMap: [],
    inputWHType: null,
    inputWHName: "",
    whTypeList: [],
    WH_PK: "",
    selectedItemDataDetail: [],
    warehouse: null,
    whMasterList: [],
    whDetailList: [],
    headerListMaster: [],
    headerListDetail: [],
  }),

  computed: {
    limitHeightMaster() {
      return this.windowHeight - 353;
    },
    limitHeightDetail() {
      return this.windowHeight - 232;
    },
  },
  created() {
        this.initHeaderList();
        this.getWH();
        this.lstLocIdMap = [{
            CODEKEY: "C",
            CODEDESC: "COM",
          },
          {
            CODEKEY: "A",
            CODEDESC: "ACTUAL",
          },
          {
            CODEKEY: "",
            CODEDESC: "",
          },
        ];
  },

  methods: {
    initHeaderList() {
            this.headerListMaster = [
              {dataField: "WH_ID",caption: this.$t("wh_id"),allowEditing: false },
              {dataField: "WH_NAME",caption: this.$t("wh_name"),allowEditing: false },
              {dataField: "STRG_NAME",caption: this.$t("strg_name"),allowEditing: false },               
            ];
            this.headerListDetail=[  
                    {dataField: "LOC_ID",caption: this.$t("loc_id"), allowEditing: true }, 
                    {dataField: "LOC_NAME",caption: this.$t("loc_name") , allowEditing: true },
                    {dataField: "ROW_NO",caption: this.$t("row_no"), allowEditing: true },                                              
                    {dataField: "STAIR_NO",caption: this.$t("stair_no"), allowEditing: true },   
                    {dataField: "LOC_ID_MAP",caption: this.$t("loc_id_map"), allowEditing: true }, 
                    {dataField: "STORE_QTY",caption: this.$t("store_qty"), allowEditing: true }, 
                    {dataField: "USE_YN",caption: this.$t("use_yn"), allowEditing: true, dataType: "checkbox" }, 
                    {dataField: "LOC_TYPE",caption: this.$t("loc_type"), allowEditing: true,
                      lookup: {
                        dataSource: this.lstLocIdMap,
                        displayExpr: "CODEDESC",
                        valueExpr: "CODEKEY"
                      },                    
                    },
                    {dataField: "DESCRIPTION",caption: this.$t("description"), allowEditing: true }                    
                  ]
    },
    onClick(obj) {
      switch (obj) {
        case "btnSearch":
          this.$refs.grdDetail01.Clear();
          this.WH_PK = "";
          this.$refs.grdMaster.loadData();
          break;
        case "btnAddNew":
          if (this._hasValue(this.WH_PK)) {           
             this.$refs.grdDetail01.addRowStruct({
              TLG_IN_WH_PK: this.WH_PK,
              USE_YN: 'Y'             
             });
          }
          else
          {
            this.$refs.alertDialog.showAlert("warning","warning",this.$t("pls_select_warehouse_first")); 
          }
          break;

        case "btnDelete":
            this.$refs.grdDetail01.deleteRows();
          break;
        case "btnSave":
          let arrDataSource  = this.$refs.grdDetail01.getDataSource();
          for (let i = 0; i < arrDataSource.length; i++)
          {
              if (!this._hasValue(arrDataSource[i].LOC_ID) )
              {
                  this.$refs.alertDialog.showAlert("warning","warning",this.$t("pls_input_location_id_for_all_detail")); 
                  return;
              }
              if (!this._hasValue(arrDataSource[i].LOC_NAME) )
              {
                  this.$refs.alertDialog.showAlert("warning","warning",this.$t("pls_input_location_name_for_all_detail")); 
                  return;
              }
          }
          this.$refs.grdDetail01.saveData();
          break;
      }
    },

    getWH() {
      this.$axios
        .$post("dso/callproc", {
          proc: "SYS_SEL_IN_STORAGE",
          para: ["TEMP"],
        })
        .then((res) => {
          if (res.data && res.data.length) {
            this.whTypeList = res.data;
          }
        });
    },

    refreshDetail() {
      this.whDetailList = [];
      this.warehouse = null;
    },

  
    selectionChangedDetail(e) {
      this.selectedItemDataDetail = e.selectedRowsData;
    },

    selectionChangedMaster(e) {
      this.WH_PK = e.data.PK;          
      this.warehouse =
        "Warehouse: " +
        e.data.WH_ID +
        " - " +
        e.data.WH_NAME;
        this.$refs.grdDetail01.loadData();
    },
  },
};
</script>
