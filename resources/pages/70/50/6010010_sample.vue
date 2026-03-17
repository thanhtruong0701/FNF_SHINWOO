<template>
  <v-container fluid class="pa-0">
    <v-row no-gutters>
      <v-col cols="12">
        <!--Phần Search Master-->
        <v-row justify="center">
          <v-col cols="12">
            <v-card outlined tile>
              <v-container fluid class="py-0">
                <v-row justify="start">
                  <v-col md="3" sm="3" cols="3">
                    <v-select
                      dense
                      cache-items
                      hide-details
                      outlined
                      item-value="PK"
                      item-text="PARTNER_NAME"
                      :label="$t('company')"
                      :items="companyList"
                      v-model="selectedCompany"
                    ></v-select>
                  </v-col>
                  <v-col md="2" sm="3" cols="3">
                    <v-text-field
                      clearable
                      dense
                      hide-details
                      outlined
                      :label="$t('acntid')"
                      v-model="acntCodeID"
                    ></v-text-field>
                  </v-col>
                  <v-col md="2" sm="3" cols="6">
                    <v-text-field
                      clearable
                      dense
                      hide-details
                      outlined
                      :label="$t('acntname','6010010')"
                      v-model="acntCodeName"
                    ></v-text-field>
                  </v-col>
                  <v-col
                    md="3"
                    sm="1"
                    cols="3"
                    class="text-left text-caption"
                  >{{this.totalRecords}} record(s) / MaxID: {{this.maxAcntID}}</v-col>
                  <v-col md="2" sm="1" cols="3" class="text-right">
                    <v-btn
                      icon
                      tile
                      :color="currentTheme"
                      :disabled="isProcessing"
                      @click="onSearchMaster"
                    >
                      <v-icon>mdi-magnify</v-icon>
                    </v-btn>
                    <v-btn
                      icon
                      tile
                      color="success"
                      :disabled="isProcessing"
                      @click="onAddAcntMaster"
                    >
                      <v-icon>mdi-plus-thick</v-icon>
                    </v-btn>
                    <v-btn
                      icon
                      depressed
                      tile
                      color="error"
                      :disabled="isProcessing"
                      @click="onDeleteAcntMaster"
                    >
                      <v-icon>{{ selectionMode === 'none' ? 'mdi-delete-outline' : 'mdi-delete-empty' }}</v-icon>
                    </v-btn>
                    <v-btn
                      icon
                      tile
                      :color="currentTheme"
                      :disabled="isProcessing"
                      @click="onSaveMaster"
                    >
                      <v-icon>mdi-content-save</v-icon>
                    </v-btn>
                  </v-col>
                </v-row>
              </v-container>
            </v-card>
          </v-col>
        </v-row>
        <!--Phần DataGrid Master-->
        <v-row justify="start" v-if="showGridMaster">
          <v-col cols="12" class="py-0">
            <v-card outlined tile v-resize="onResize">
              <DxDataGrid
                ref="gridMaster"
                column-resizing-mode="widget"
                :allow-column-resizing="true"
                :column-auto-width="true"
                :show-borders="true"
                :show-row-lines="true"
                :show-column-lines="true"
                :hoverStateEnabled="true"
                :selection="{ mode: 'single' }"
                :focused-row-enabled="true"
                :height="limitHeight"
                :data-source="listAcntID"
                key-expr="PK"
                @selection-changed="onSelectionAcntID"
                @row-updated="checkUpdatedAcntMaster"
                @init-new-row="initNewRowMaster"
                @row-inserted="rowInsertedMaster"
              >                
                <DxColumn
                  cell-template="dataRowTemplate"
                  :width="50"
                  :fixed="true"
                  :caption="$t('ord')"
                  class="text-center"
                ></DxColumn>
                <DxColumn data-field="ID" :caption="$t('acntid')">
                  <DxRequiredRule :message="$t('please_fill_in_this_field', 'common')" />
                </DxColumn>
                <DxColumn data-field="CODE_NM" :caption="$t('acntname')">
                  <DxRequiredRule :message="$t('please_fill_in_this_field', 'common')" />
                </DxColumn>
                <DxColumn
                  cell-template="use-yn-template"
                  data-field="USE_YN"
                  :allow-editing="false"
                  :caption="$t('use_yn')"
                ></DxColumn>
                <DxColumn :width="250" data-field="REMARK" :caption="$t('remark')"></DxColumn>
                <DxColumn data-field="NM1_NAME" :caption="$t('num_1_name')"></DxColumn>
                <DxColumn data-field="NM2_NAME" :caption="$t('num_2_name')"></DxColumn>
                <DxColumn data-field="NM3_NAME" :caption="$t('num_3_name')"></DxColumn>
                <DxColumn data-field="NM4_NAME" :caption="$t('num_4_name')"></DxColumn>
                <DxColumn data-field="NM5_NAME" :caption="$t('num_5_name')"></DxColumn>
                <DxColumn data-field="NM6_NAME" :caption="$t('num_6_name')"></DxColumn>
                <DxColumn data-field="NM7_NAME" :caption="$t('num_7_name')"></DxColumn>
                <DxColumn data-field="NM8_NAME" :caption="$t('num_8_name')"></DxColumn>
                <DxColumn data-field="NM9_NAME" :caption="$t('num_9_name')"></DxColumn>
                <DxColumn data-field="NM10_NAME" :caption="$t('num_10_name')"></DxColumn>
                <DxColumn data-field="CH1_NAME" :caption="$t('cha_1_name')"></DxColumn>
                <DxColumn data-field="CH2_NAME" :caption="$t('cha_2_name')"></DxColumn>
                <DxColumn data-field="CH3_NAME" :caption="$t('cha_3_name')"></DxColumn>
                <DxColumn data-field="CH4_NAME" :caption="$t('cha_4_name')"></DxColumn>
                <DxColumn data-field="CH5_NAME" :caption="$t('cha_5_name')"></DxColumn>
                <DxColumn data-field="CH6_NAME" :caption="$t('cha_6_name')"></DxColumn>
                <DxColumn data-field="CH7_NAME" :caption="$t('cha_7_name')"></DxColumn>
                <DxColumn data-field="CH8_NAME" :caption="$t('cha_8_name')"></DxColumn>
                <DxColumn data-field="CH9_NAME" :caption="$t('cha_9_name')"></DxColumn>
                <DxColumn data-field="CH10_NAME" :caption="$t('cha_10_name')"></DxColumn>
                <DxColumn
                  cell-template="sys-yn-template"
                  data-field="SYS_YN"
                  :allow-editing="false"
                  :caption="$t('sys_yn')"
                ></DxColumn>

                <template #dataRowTemplate="{ data: rowInfo }">
                  <div>{{rowInfo.rowIndex+1}}</div>
                </template>

                <template #use-yn-template="{ data }">
                  <DxCheckBox
                    :value="data.value === 'Y' ? true : false"
                    @valueChanged="valueChangedMaster($event, data.column.dataField, data.rowIndex)"
                  />
                </template>

                <template #sys-yn-template="{ data }">
                  <DxCheckBox
                    :value="data.value === 'Y' ? true : false"
                    @valueChanged="valueChangedMaster($event, data.column.dataField, data.rowIndex)"
                  />
                </template>
                <DxEditing mode="cell" start-edit-action="dblClick" :allow-updating="true" />
                <DxScrolling mode="infinite" />

              </DxDataGrid>
            </v-card>
          </v-col>
        </v-row>
        <!--Phần Search Details-->
        <v-row justify="start">
          <v-col cols="12">
            <v-card outlined tile>
              <v-container fluid class="py-0">
                <v-row justify="start">
                  <v-col md="3" sm="3" cols="12">
                    <v-btn text icon color="red lighten-2" @click="onShowFullDetails">
                      <v-icon color="orange darken-2">{{ this.myIcon}}</v-icon>
                    </v-btn>
                  </v-col>
                  <v-col md="2" sm="3" cols="12">
                    <v-text-field
                      clearable
                      dense
                      hide-details
                      outlined
                      :label="$t('acntcode')"
                      v-model="detailCode"
                    ></v-text-field>
                  </v-col>
                  <v-col
                    md="5"
                    sm="1"
                    cols="3"
                    class="text-left text-caption"
                  >Name: {{this.focusedAcntName}}</v-col>

                  <v-col md="2" sm="1" cols="3" class="text-right">
                    <v-btn
                      icon
                      tile
                      :color="currentTheme"
                      :disabled="isProcessing"
                      @click="onSearchDetails"
                    >
                      <v-icon>mdi-magnify</v-icon>
                    </v-btn>
                    <v-btn icon tile color="success" :disabled="isProcessing" @click="onAddDetail">
                      <v-icon>mdi-plus-thick</v-icon>
                    </v-btn>
                    <v-btn
                      icon
                      depressed
                      tile
                      color="error"
                      :disabled="isProcessing"
                      @click="markDeleteDetails"
                    >
                      <v-icon>{{ selectionMode === 'none' ? 'mdi-delete-outline' : 'mdi-delete-empty' }}</v-icon>
                    </v-btn>
                    <v-btn
                      icon
                      tile
                      :color="currentTheme"
                      :disabled="isProcessing"
                      @click="onSaveDetail"
                    >
                      <v-icon>mdi-content-save</v-icon>
                    </v-btn>
                  </v-col>
                </v-row>
              </v-container>
            </v-card>
          </v-col>
        </v-row>
        <!--Phần DataGrid Detail-->
        <v-row justify="start">
          <v-col cols="12" class="py-0">
            <v-card outlined tile v-resize="onResize">
              <DxDataGrid
                ref="gridDetail"
                column-resizing-mode="widget"
                :allow-column-resizing="true"
                :column-auto-width="true"
                :data-source="listAcntDetails"
                :show-borders="true"
                :hoverStateEnabled="true"
                :show-row-lines="true"
                :show-column-lines="true"
                key-expr="PK"                
                :focused-row-enabled="true"                                
                :height="limitHeightGridDetails"
                @selection-changed="onSelectionDetail"
                @row-updated="checkUpdatedAcntDetail"
                @init-new-row="initNewRowDetail"
                @row-inserted="rowInsertedDetail"
                
              >
                <DxColumn
                  :width="50"
                  :fixed="true"
                  :caption="$t('ord')"
                  data-field="ORD"
                ></DxColumn>

                <DxColumn
                  cell-template="def-yn-template"
                  data-field="DEF_YN"
                  :allow-editing="false"
                  :caption="$t('def')"
                ></DxColumn>

                <DxColumn data-field="CODE" :caption="$t('dtl_code')"></DxColumn>
                <DxColumn data-field="CODE_NM" :caption="$t('dtl_name')"></DxColumn>
                <DxColumn data-field="CODE_LNM" :caption="$t('dtl_lname')"></DxColumn>
                <DxColumn data-field="CODE_FNM" :caption="$t('dtl_fname')"></DxColumn>
                <DxColumn data-field="NUM_1" :caption="$t('debit')"></DxColumn>
                <DxColumn data-field="NUM_2" :caption="$t('credit')"></DxColumn>
                <DxColumn data-field="NUM_3" :caption="$t('dtl_num3name')"></DxColumn>
                <DxColumn data-field="NUM_4" :caption="$t('dtl_num4name')"></DxColumn>
                <DxColumn data-field="NUM_5" :caption="$t('dtl_num5name')"></DxColumn>
                <DxColumn data-field="NUM_6" :caption="$t('dtl_num6name')"></DxColumn>
                <DxColumn data-field="NUM_7" :caption="$t('dtl_num7name')"></DxColumn>
                <DxColumn data-field="NUM_8" :caption="$t('dtl_num8name')"></DxColumn>
                <DxColumn data-field="NUM_9" :caption="$t('dtl_num9name')"></DxColumn>
                <DxColumn data-field="NUM_10" :caption="$t('dtl_num10name')"></DxColumn>
                <DxColumn data-field="CHAR_1" :caption="$t('dtl_debit2')"></DxColumn>
                <DxColumn data-field="CHAR_2" :caption="$t('dtl_credit2')"></DxColumn>
                <DxColumn data-field="CHAR_3" :caption="$t('dtl_char3name')"></DxColumn>
                <DxColumn data-field="CHAR_4" :caption="$t('dtl_char4name')"></DxColumn>
                <DxColumn data-field="CHAR_5" :caption="$t('dtl_char5name')"></DxColumn>
                <DxColumn data-field="CHAR_6" :caption="$t('dtl_char6name')"></DxColumn>
                <DxColumn data-field="CHAR_7" :caption="$t('dtl_char7name')"></DxColumn>
                <DxColumn data-field="CHAR_8" :caption="$t('dtl_char8name')"></DxColumn>
                <DxColumn data-field="CHAR_9" :caption="$t('dtl_char9name')"></DxColumn>
                <DxColumn data-field="CHAR_10" :caption="$t('dtl_char10name')"></DxColumn>

                <DxColumn
                  cell-template="use-yn-dtl-template"
                  data-field="USE_YN"
                  :allow-editing="false"
                  :caption="$t('use_yn')"
                ></DxColumn>

                <DxColumn data-field="REMARK" :caption="$t('remark')"></DxColumn>

                <template #def-yn-template="{ data }">
                  <DxCheckBox
                    :value="data.value === 'Y' ? true : false"
                    @valueChanged="valueChangedDetail($event, data.column.dataField, data.rowIndex)"
                  />
                </template>

                <template #use-yn-dtl-template="{ data }">
                  <DxCheckBox
                    :value="data.value === 'Y' ? true : false"
                    @valueChanged="valueChangedDetail($event, data.column.dataField, data.rowIndex)"
                  />
                </template>

                <DxEditing mode="cell" start-edit-action="dblClick" :allow-updating="true" />
                <DxScrolling mode="infinite" />
                <DxSelection                  
                  :show-check-boxes-mode="checkBoxesMode"
                  mode="multiple"
                />
              </DxDataGrid>
            </v-card>
          </v-col>
        </v-row>
      </v-col>
    </v-row>

    <delete-dialog ref="deleteDialogMaster" :deleteProps="deletePropsMaster" @returnDeletedItem="removeDeletedItemMaster"></delete-dialog>
    
  </v-container>
</template>

<script>
//import CellGridTextField from "@/components/table/CellGridTextField";
//import CellGridSelect from "@/components/table/CellGridSelect";
import CellGridCheckbox from "@/components/table/CellGridCheckbox";
import DeleteDialog from "@/components/dialog/DeleteDialog";
//import CellGridDatePicker from "@/components/table/CellGridDatePicker";
import moment from "moment";

// import {
//   DxDataGrid,
//   DxColumn,
//   DxPaging,
//   DxSelection,
//   DxFilterRow
// } from "devextreme-vue/data-grid";

export default {

  layout: "default",
  middleware: "user",

  /*     DxDataGrid,
    DxColumn,
    DxPaging,
    DxSelection,
    DxFilterRow,
    CellGridTextField,
    CellGridSelect,
    CellGridDatePicker,
 */

  components: {
    CellGridCheckbox,
    DeleteDialog
  },

  data: () => ({
    // data v-select
    companyList: [],
    selectedCompany: "",
    selectedItemKeys: [],

    // Search Options
    acntCodeID: "",
    acntCodeName: "",
    showGridMaster: true,
    detailCode: "",
    acntId_Pk: 0,
    maxAcntID: "",

    //selected rows
    selectedItemKeysMaster: [],
    selectedItemKeysDetail: [],

    //focused row key
    focusedRowKeyMaster: "",
    focusedRowKeyDetail: -1,

    // Table Data
    checkBoxesMode: 'none',
    listAcntID: [],
    listAcntDetails: [],
    selectionMode: "",

    //Delete dialog confirm
    deleteDialogMaster: false,
    deleteConfirm: false,
    deletePropsMaster: [],
    deleteDialogDetail: false,
    deletePropsDetail: [],

    //labels
    totalRecords: 0,
    maxID: "",
    focusedAcntName: "",

    //button icon
    myIcon: "mdi-arrow-down-bold-box-outline",

    //height limit
    decreaseHeight: 170,
    limitHeightGridDetails: 50
  }),

  created() {
    this.getCompanyList();
  },

  computed: {
    getUser: function() {
      return this.$store.getters["auth/user"];
    },

    limitHeight() {
      return this.windowHeight - (320 + this.decreaseHeight);
    }
  },

  methods: {

    // Search master
    onSearchMaster() {
      this.getAcntIDList();
    },

    //add new master
    onAddAcntMaster() {
      this.$refs.gridMaster.instance.addRow();      
      
    },

    initNewRowMaster(e) {
      e.data._rowstatus = "i";
    },

    rowInsertedMaster(e) {
      e.data.PK = "";
      e.data.ID = "";
      e.data.CODE_NM = "";
      e.data.USE_YN = "Y";
      e.data.REMARK = "";
      e.data.NM1_NAME = "";
      e.data.NM2_NAME = "";
      e.data.NM3_NAME = "";
      e.data.NM4_NAME = "";
      e.data.NM5_NAME = "";
      e.data.NM6_NAME = "";
      e.data.NM7_NAME = "";
      e.data.NM8_NAME = "";
      e.data.NM9_NAME = "";
      e.data.NM10_NAME = "";
      e.data.CH1_NAME = "";
      e.data.CH2_NAME = "";
      e.data.CH3_NAME = "";
      e.data.CH4_NAME = "";
      e.data.CH5_NAME = "";
      e.data.CH6_NAME = "";
      e.data.CH7_NAME = "";
      e.data.CH8_NAME = "";
      e.data.CH9_NAME = "";
      e.data.CH10_NAME = "";
      e.data.SYS_YN = "N";
      e.data.TCO_COMPANY_PK = this.selectedCompany;

      this.listAcntID.unshift(e.data);
      this.listAcntID.pop();
      this.focusedRowKeyMaster = "";
    },

    checkUpdatedAcntMaster(data) {

      if(!data.cancel) {
        if(data.data._rowstatus !== "i") {
          data.data._rowstatus = 'u'
        }
      }

    },

    valueChangedMaster(e, colName, rowIndex) {
      const newValue = e.value ? "Y" : "N";
      this.changeValueMaster(newValue, colName, rowIndex, true);
      //alert(newValue)
    },

    changeValueMaster(value, key, idx, isModified) {
      this.listAcntID.map((item, index) => {
        if (index === idx) {
          this.$set(item, key, value);
          if (isModified && item.PK) {
            item._rowstatus = "u";
          }
        }
      });

    },

    // save master
    onSaveMaster() {
      //alert('a')
      this.saveMaster()

    },

    onDeleteAcntMaster() {
      this.$refs.deleteDialogMaster.dialogIsShow = true
      this.deletePropsMaster = {
        proc: "ac_upd_6010010_acntidmaster",
        para: [ 'd', this.focusedRowKeyMaster, '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '' ],
        arrayName: 'listAcntID'
      }
      //alert(this.deleteProps.proc);
      //alert(this.deleteProps.para[1]);
    },    

    removeDeletedItemMaster(deletedItemPK, arrayName) {
      deletedItemPK = this.focusedRowKeyMaster

      if(deletedItemPK && arrayName) {
        const idx = this[arrayName].findIndex(x => x.PK === deletedItemPK)
        if(idx > -1) {
          this[arrayName].splice(idx, 1)
        }
      }

    },    

    onAddDetail() {
      this.$refs.gridDetail.instance.addRow();

    },

    // onDeleteDetail() {

    //   this.$refs.deleteDialogDetail.dialogIsShow = true

    // },

    onSaveDetail() {
      this.saveDetail()

    },

    onSearchDetails() {

      this.getAcntCodeDetailList();

    },

    onSelectionDetail(data){
      this.selectedItemKeysDetail = data.selectedRowKeys
      
    },

    markDeleteDetails() {

      alert(this.selectedItemKeysDetail.length)

      //alert(this.selectedItemKeysDetail.length)

      if(!this.selectedItemKeysDetail.length) {

        this.listAcntDetails.forEach((item, index) => {
          if(item._rowstatus === "d") {
            item._rowstatus = ""
            this.setMarkedDeleteRowColor(false, index)
          }
        })
      } else {
        for (let i = 0; i < this.listAcntDetails.length; i++) {
          const acntIDCode = this.listAcntDetails[i]

          for (let j = 0; j < this.selectedItemKeysDetail.length; j++) {
            const item = this.selectedItemKeysDetail[j]

            if(item === acntIDCode.PK) {

              if(acntIDCode._rowstatus !== "d") {
                acntIDCode._rowstatus = "d"
                this.setMarkedDeleteRowColor(true, i)
              } else {
                acntIDCode._rowstatus = ""
                this.setMarkedDeleteRowColor(false, i)
              }
            }
          }
        }
      }
    },    

    setMarkedDeleteRowColor(isMarked, idx) {

      const element = this.$refs.gridDetail.instance.getRowElement(idx)

      if(element) {
        if(isMarked) {
          // element[0].classList.add('mark-delete')
          element[0].style.background = "#ff5252"
          element[0].style.color = "#fff"

        } else {
          // element[0].classList.remove('mark-delete')
          element[0].style.background = ""
          element[0].style.color = ""

        }
      }
    },

    initNewRowDetail(e){
      e.data._rowstatus = "i";
    }, 
    
    rowInsertedDetail(e){

      e.data.PK = "";
      e.data.TAC_COMMCODE_MASTER_PK = this.acntId_Pk
      e.data.ORD = "";
      e.data.DEF_YN = "N";
      e.data.CODE = "";
      e.data.CODE_NM = "";
      e.data.CODE_LNM = "";
      e.data.CODE_FNM = "";
      e.data.NUM_1 = "";
      e.data.NUM_2 = "";
      e.data.NUM_3 = "";
      e.data.NUM_4 = "";
      e.data.NUM_5 = "";
      e.data.NUM_6 = "";
      e.data.NUM_7 = "";
      e.data.NUM_8 = "";
      e.data.NUM_9 = "";
      e.data.NUM_10 = "";
      e.data.CHAR_1 = "";
      e.data.CHAR_2 = "";
      e.data.CHAR_3 = "";
      e.data.CHAR_4 = "";
      e.data.CHAR_5 = "";
      e.data.CHAR_6 = "";
      e.data.CHAR_7 = "";
      e.data.CHAR_8 = "";
      e.data.CHAR_9 = "";
      e.data.CHAR_10 = "";
      e.data.USE_YN = "Y"
      e.data.REMARK = ""

      this.listAcntDetails.unshift(e.data);
      this.listAcntDetails.pop();
      this.focusedRowKeyDetail = "";

    }, 
    
    checkUpdatedAcntDetail(data){
      if(!data.cancel) {
        if(data.data._rowstatus !== "i") {
          data.data._rowstatus = 'u'
        }
      }

    }, 
    
    valueChangedDetail(e, colName, rowIndex){
      const newValue = e.value ? 'Y' : 'N'
      this.changeValueDetail(newValue, colName, rowIndex, true)

    },

    changeValueDetail(value, key, idx, isModified) {

      this.listAcntDetails.map((item, index) => {
        if(index === idx) {
          this.$set(item, key, value)
          if(isModified && item.PK) {
            item._rowstatus = "u"
          }
        }
      })

    },    
  
    onSelectionAcntID(data) {
      this.selectedItemKeysMaster = data.selectedRowKeys
      //alert(this.selectedItemKeysMaster.length)

      if(this.selectedItemKeysMaster.length > 0){

        const item = this.selectedItemKeysMaster[0]        

        for (let j = 0; j < this.listAcntID.length; j++) {
          
          if(item === this.listAcntID[j].PK) {
            this.focusedRowKeyMaster = item
            this.acntId_Pk = item;                             

            this.focusedAcntName = this.listAcntID[j].CODE_NM;
            break
          }
        }
      }      
      
      //alert(this.acntId_Pk)

      this.getAcntCodeDetailList();
    },    

    onShowFullDetails() {
      if (this.myIcon == "mdi-arrow-up-bold-box-outline") {
        this.myIcon = "mdi-arrow-down-bold-box-outline";
        this.showGridMaster = true;
      } else {
        this.myIcon = "mdi-arrow-up-bold-box-outline";
        this.showGridMaster = false;
      }

      if (this.showGridMaster)
        this.limitHeightGridDetails =
          this.windowHeight - (320 + this.decreaseHeight);
      else this.limitHeightGridDetails = this.windowHeight - 320;
    },

    async getCompanyList() {
      const dso = {
        type: "list",
        selpro: "LG_SEL_2010020_COMPANY",
        para: [""]
      };
      const result = await this._dsoCall(dso, "select", false);
      if (result) {
        this.companyList = result;
      } else {
        this.companyList = [];
      }

    },

    async getAcntIDList() {
      let pa = [];
      this.acntCodeID = this.acntCodeID ? this.acntCodeID : "";
      this.acntCodeName = this.acntCodeName ? this.acntCodeName : "";

      pa = [this.acntCodeID, this.acntCodeName, this.selectedCompany];

      const dso = {
        type: "grid",
        selpro: "ac_sel_6010010_acntidmaster",
        para: pa //type array[]
      };
      this.listAcntID = await this._dsoCall(dso, "select", false);

      this.totalRecords = this.listAcntID.length;

      this.maxAcntID = this.listAcntID[this.listAcntID.length - 1].ID;
      //alert(this.maxAcntID)
    },

    async getAcntCodeDetailList() {
      let pa = [];
      this.detailCode = this.detailCode ? this.detailCode : "";

      pa = [this.acntId_Pk, this.detailCode];

      const dso = {
        type: "grid",
        selpro: "ac_sel_6010010_acntid_details",
        para: pa //type array[]
      };
      this.listAcntDetails = await this._dsoCall(dso, "select", false);
    },

    async saveMaster() {

      const dataIsModified = this.listAcntID.some(x => x._rowstatus !== "")
      if(dataIsModified) {
        const dso = {
          type: 'grid',
          selpro: 'ac_sel_6010010_acntidmaster',
          updpro: 'ac_upd_6010010_acntidmaster',
          para: [ this.acntCodeID, this.acntCodeName, this.selectedCompany ],
          elname: [ '_rowstatus', 'PK', 'ID', 'CODE_NM', 'USE_YN', 'REMARK', 'NM1_NAME', 'NM2_NAME', 'NM3_NAME', 'NM4_NAME', 'NM5_NAME', 'NM6_NAME',
          'NM7_NAME', 'NM8_NAME', 'NM9_NAME', 'NM10_NAME', 'CH1_NAME', 'CH2_NAME', 'CH3_NAME', 'CH4_NAME', 'CH5_NAME', 'CH6_NAME', 'CH7_NAME', 'CH8_NAME', 'CH9_NAME', 'CH10_NAME', 'SYS_YN', 'TCO_COMPANY_PK' ],
          data: this.listAcntID,
        }
        this.listAcntID = await this._dsoCall(dso, 'update', true);

      }      
    },

    async saveDetail() {

      const dataIsModified = this.listAcntDetails.some(x => x._rowstatus !== "")

      if(dataIsModified) {
        const dso = {
          type: 'grid',
          selpro: 'ac_sel_6010010_acntid_details',
          updpro: 'ac_upd_6010010_acntid_details',
          para: [ this.acntId_Pk, this.detailCode ],
          elname: [ '_rowstatus', 'PK', 'TAC_COMMCODE_MASTER_PK', 'ORD', 'DEF_YN', 'CODE', 'CODE_NM', 'CODE_LNM', 'CODE_FNM', 'NUM_1', 'NUM_2', 'NUM_3',
          'NUM_4', 'NUM_5', 'NUM_6', 'NUM_7', 'NUM_8', 'NUM_9', 'NUM_10', 'CHAR_1', 'CHAR_2', 'CHAR_3', 'CHAR_4', 'CHAR_5', 'CHAR_6', 'CHAR_7', 'CHAR_8', 
          'CHAR_9', 'CHAR_10', 'USE_YN', 'REMARK' ],
          data: this.listAcntDetails,
        }
        this.listAcntDetails = await this._dsoCall(dso, 'update', true);

      }      
    },

    removeDeletedItemDetail(){

    },


  },

  mounted() {
    const user = this.getUser;
    //console.log(user);
    this.selectedCompany = user.TCO_COMPANY_PK;

    if (this.showGridMaster)
      this.limitHeightGridDetails =
        this.windowHeight - (320 + this.decreaseHeight);
    else this.limitHeightGridDetails = this.windowHeight - 320;
  }



};



</script>
