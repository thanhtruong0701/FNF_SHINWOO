<template>
  <v-container fluid class="px-0 pt-0" v-resize="onResize">
    <v-row no-gutters>
      <v-col cols="12" class="pa-1">       
        <v-row no-gutters>
          <v-col cols="12">
            <v-card class="pa-2 pt-0" v-show="selectedTab === '1'">
              <v-row align="center" justify="space-between">
                <v-col md="4" class="pt-0">
                  <v-select
                    id="lstFactorySearch"
                    v-model="model_Right.TLG_PB_FACTORY_PK"
                    :label="$t('lbl_factory')"
                    :items="dataList.lstFactory"
                    item-value="CODEKEY"
                    item-text="CODEDESC"                    
                    dense
                    cache-items
                    hide-details                    
                  />
                </v-col>               
                <v-col md="2" class="pt-0">
                  <v-menu
                    ref="menuFromDt"
                    :close-on-content-click="true"
                    :return-value.sync="model_Right.INPUT_DATE"
                    transition="scale-transition"
                    offset-y
                    max-width="290px"
                    min-width="290px"
                  >
                    <template v-slot:activator="{ on, attrs }">
                      <v-text-field
                        v-model="model_Right.INPUT_DATE"
                        :label="$t('lbl_date')"
                        readonly
                        hide-details
                        dense
                        v-bind="attrs"
                        v-on="on"
                      ></v-text-field>
                    </template>
                    <v-date-picker
                      v-model="model_Right.INPUT_DATE"
                      type="date"
                      no-title
                      scrollable
                      @input="$refs.menuFromDt.save(model_Right.INPUT_DATE)"
                    ></v-date-picker>
                  </v-menu>                
                </v-col>
                <v-col md="2" class="pt-0">
                  <v-select
                    id="lstWorkShift"                  
                    :label="$t('lbl_work_shift')"
                    v-model="model_Right.WORK_SHIFT"                   
                    item-value="CODEKEY"
                    item-text="CODEDESC"
                    :items="dataList.lstWorkShift"               
                    dense
                    cache-items
                    hide-details

                  />
                </v-col>    
                 <v-col md="2" class="pt-0">
                  <v-select
                    id="lstOrderType"                  
                    :label="$t('lbl_order_type')"
                    v-model="model_Right.ORDER_TYPE"                   
                    item-value="CODEKEY"
                    item-text="CODEDESC"
                    :items="dataList.lstOrderType"               
                    dense
                    cache-items
                    hide-details
                  />
                </v-col>        
                <v-col md="2" class="pt-0">  
                    <v-btn
                      icon
                      tile
                      dark
                      :color="currentTheme"
                      @click="onClickButton('btnSearch')"
                    >
                      <v-icon>mdi-magnify</v-icon>
                    </v-btn>                      
                  <v-btn
                    outlined
                    ripple
                    text
                    x-small
                    v-show="gw_btnAddNew.visibled"
                    @click="onClickButton('btnAddNew')"
                    :color="currentTheme"                    
                  >{{this.$t('btn_add')}}</v-btn>

                 <v-tooltip bottom>
                    <template v-slot:activator="{ on }">
                      <v-btn
                        icon
                        tile
                        :color="currentTheme"
                        :disabled="isProcessing"
                        @click="onClickButton('btnDelete')"
                        v-on="on"
                      >
                        <v-icon>mdi-delete</v-icon>
                      </v-btn>
                    </template>
                    <span>{{ $t("delete", "common") }}</span>
                  </v-tooltip>                
                  <v-tooltip bottom>
                    <template v-slot:activator="{ on }">
                      <v-btn
                        icon
                        tile
                        v-show="gw_btnSave.visibled"
                        color="success"
                        :disabled="gw_btnSave.disabled"
                        @click="onClickButton('btnSave')"
                        v-on="on"
                      >
                        <v-icon>mdi-content-save</v-icon>
                      </v-btn>
                    </template>
                    <span>{{ $t("save", "common") }}</span>
                  </v-tooltip>
                  
                </v-col>
              </v-row>
              <v-row align="center" justify="space-between">
                <v-col md="2" class="pt-0">
                  <v-select
                    v-model="model_Right.TLG_PB_LINEGROUP_PK"
                    :label="$t('lbl_line_group')"
                    item-value="CODEKEY"
                    item-text="CODEDESC"
                    :items="dataList.lstLGroup"
                    @change="onChangeField('lstLGroup')"
                    dense
                    hide-details                    
                  />
                </v-col>         
                 <v-col md="2" class="pt-0">
                  <v-select
                    v-model="model_Right.TLG_PB_LINE_PK"
                    :label="$t('lbl_line')"
                    item-value="CODEKEY"
                    item-text="CODEDESC"  
                    :items="dataList.lstLine"                                     
                    dense
                    hide-details                    
                  />
                </v-col>  
                <v-col md="2" class="pt-0">
                  <v-select
                    v-model="model_Right.TLG_PB_PROCESS_PK"
                    :label="$t('lbl_process')"
                    item-value="CODEKEY"
                    item-text="CODEDESC"
                    :items="dataList.lstProcess"
                    @change="onChangeField('lstProcess')"
                    dense
                    hide-details
                  />
                </v-col>  
                <v-col md="4" class="pt-0">
                  <v-select
                    v-model="model_Right.TLG_PB_WORK_PROCESS_PK"
                    :label="$t('lbl_work_process')"
                    item-value="CODEKEY"
                    item-text="CODEDESC"
                    :items="dataList.lstWorkProcess"
                    dense
                    hide-details
                  />
                </v-col>   
                  <v-col md="2" class="pt-0">
                  <v-text-field
                    v-model="model_Right.ITEM"
                    :label="$t('lbl_item')"                   
                    clearable
                    dense
                    hide-details
                  />
                </v-col>         
              </v-row>
             
              <v-row align="center" justify="space-between" class="pt-0">                
                <v-col md="2" class="pt-0">
                  <v-text-field
                    dense
                    hide-details
                    disabled
                    :label="$t('lbl_good_qty')"                   
                    :value="txtTotalGoodQty |  formatNumber(2)"
                    @input="value => txtTotalGoodQty = value"
                  ></v-text-field>
                </v-col>
                <v-col md="2" class="pt-0">
                  <v-text-field
                    dense
                    hide-details
                    disabled
                    :label="$t('lbl_ng_qty')"
                    :value="txtTotalNGQty |  formatNumber(2)"
                    @input="value => txtTotalNGQty = value"
                  ></v-text-field>
                </v-col>    
                 <v-col md="2" class="pt-0">
                  <v-text-field
                    dense
                    hide-details
                    disabled
                    :label="$t('lbl_plan_time')"                   
                    :value="txtPlanTime |  formatNumber(2)"
                    @input="value => txtPlanTime = value"
                  ></v-text-field>
                </v-col>
                <v-col md="2" class="pt-0">
                  <v-text-field
                    dense
                    hide-details
                    disabled
                    :label="$t('lbl_none_time')"
                    :value="txtNoneTime |  formatNumber(2)"
                    @input="value => txtNoneTime = value"
                  ></v-text-field>
                </v-col>    
                <v-col md="4" class="pt-0">
                 
                </v-col>               
              </v-row>
              <v-row align="center" justify="space-between" class="pa-0">
                <v-col cols="12" class="pt-0">
                  <DxDataGrid
                    column-resizing-mode="widget"
                    ref="grdDetail"
                    :allow-column-resizing="true"
                    :column-auto-width="$vuetify.breakpoint.smAndDown"
                    :data-source="dataGrid2"
                    :height="limitHeight"
                    :no-data-text="$t('no_data', 'common')"
                    :show-borders="true"
                    :show-column-lines="true"
                    dateSerializationFormat="yyyyMMdd"
                    :show-row-lines="true"
                    :onCellDblClick="onCellDblClickGrd2"
                    @init-new-row="initNewRow"
                    @row-inserted="rowInserted"
                    @row-updated="checkUpdated"
                    :onCellPrepared="onCellPrepared"
                    :onRowUpdating="onEndEditGrid"
                   
                  >
                    <DxColumn
                    data-field="WORK_DT"
                    :caption="$t('grd1_work_date')"
                    data-type="date"
                    :format="curLang.DATE_FORMAT"
                    :allow-editing="false"
                    width="80"
                    css-class="cell-align-center"
                  />
                   <DxColumn 
                      data-field="WORK_SHIFT" 
                      :caption="$t('grd1_work_shift')"
                      width="80"
                      css-class="cell-align-left">
                      <DxLookup
                        display-expr="CODEDESC"
                        value-expr="CODEKEY"
                        :data-source="dataList.lstWorkShift2"
                      />
                    </DxColumn>                  
                    <DxColumn
                      data-field="WP_NM"
                      :caption="$t('grd1_wp_nm')"
                      data-type="string"
                      :allow-editing="false"
                      width="120"
                      css-class="cell-align-left"
                    />
                     <DxColumn 
                      data-field="TLG_PB_LINE_PK" 
                      :caption="$t('grd1_line_nm')"
                      width="150"
                      css-class="cell-align-left">
                      <DxLookup
                        display-expr="CODEDESC"
                        value-expr="CODEKEY"
                        :data-source="dataList.lstLine2"
                      />
                    </DxColumn>                      
                    <DxColumn data-field="TLG_IT_ITEM_PK" :allow-editing="false" :visible="false" />
                    <DxColumn
                      data-field="ITEM_CODE"
                      :caption="$t('grd1_item_code')"
                      data-type="string"
                      :allow-editing="false"
                      width="120"
                      css-class="cell-align-left"
                    />
                    <DxColumn
                      data-field="ITEM_NAME"
                      :caption="$t('grd1_item_name')"
                      data-type="string"
                      :allow-editing="false"
                      width="240"
                      css-class="cell-align-left"
                    />                   
                    <DxColumn
                      data-field="GOOD_QTY"
                      :caption="$t('grd1_good_qty')"
                      data-type="number"
                      format="###,###,###"
                      :allow-editing="true"
                      width="80"
                      css-class="cell-align-right"
                    />
                    <DxColumn
                      data-field="NG_QTY"
                      :caption="$t('grd1_ng_qty')"
                      data-type="number"
                      format="###,###,###"
                      :allow-editing="true"
                      width="80"
                      css-class="cell-align-right"
                    />
                     <DxColumn
                      data-field="EMP_NAME"
                      :caption="$t('grd1_emp_name')"
                      data-type="string"
                      :allow-editing="false"
                      width="150"
                      css-class="cell-align-left"
                    />
                    <DxColumn
                      data-field="MACHINE_STD_TIME"
                      :caption="$t('grd1_machine_std_time')"
                      data-type="number"
                      format="###,###,###.##"
                      :allow-editing="true"
                      width="80"
                      css-class="cell-align-right"
                    />
                    <DxColumn
                      data-field="TOTAL_STD_TIME"
                      :caption="$t('grd1_total_std_time')"
                      data-type="number"
                      format="###,###,###.##"
                      :allow-editing="true"
                      width="80"
                      css-class="cell-align-right"
                    />
                    <DxColumn
                      data-field="NONE_WORK_TIME"
                      :caption="$t('grd1_none_work_time')"
                      data-type="number"
                      format="###,###,###.##"
                      :allow-editing="false"
                      width="80"
                      css-class="cell-align-right"
                    />
                     <DxColumn data-field="TLG_MA_MOLD_PK" :allow-editing="false" :visible="false" />
                    <DxColumn
                      data-field="MOLD_CODE"
                      :caption="$t('grd1_mold_code')"
                      data-type="string"
                      :allow-editing="false"
                      width="100"
                      css-class="cell-align-left"
                    />
                    <DxColumn
                      data-field="ACT_CAVITY"
                      :caption="$t('grd1_act_cavity')"
                      data-type="string"
                      :allow-editing="false"
                      width="80"
                      css-class="cell-align-right"
                    />
                     <DxColumn
                      data-field="OPERATING_RATE"
                      :caption="$t('grd1_openrating_rate')"
                      data-type="string"
                      :allow-editing="false"
                      width="80"
                      css-class="cell-align-right"
                    />
                    <DxColumn
                      data-field="PERFORMANCE_OEE"
                      :caption="$t('grd1_performance_oef')"
                      data-type="string"
                      :allow-editing="false"
                      width="80"
                      css-class="cell-align-right"
                    />
                     <DxColumn
                      data-field="OK_QTY_RATE"
                      :caption="$t('grd1_ok_qty_rate')"
                      data-type="string"
                      :allow-editing="false"
                      width="80"
                      css-class="cell-align-right"
                    />
                    <DxColumn
                      data-field="WI_NO"
                      :caption="$t('grd1_wi_no')"
                      data-type="string"
                      :allow-editing="false"
                      width="120"
                      css-class="cell-align-left"
                    />
                     <DxColumn
                      data-field="LOT_NO"
                      :caption="$t('grd1_lot_no')"
                      data-type="string"
                      :allow-editing="false"
                      width="120"
                      css-class="cell-align-left"
                    />
                    <DxColumn
                      data-field="CHARGER_NM"
                      :caption="$t('grd1_charger_nm')"
                      data-type="string"
                      :allow-editing="false"
                      width="120"
                      css-class="cell-align-left"
                    />
                    <DxEditing mode="cell" :allow-updating="true" startEditAction="dblClick" />
                    <DxSelection mode="multiple" show-check-boxes-mode="none" />
                    <DxKeyboardNavigation :edit-on-key-press="true" />
                  </DxDataGrid>
                </v-col>
              </v-row>
            </v-card>                      
          </v-col>
        </v-row>
      </v-col>
    </v-row>    
    <dialog-master-wi ref="refDialogMasterWi"  @callBackData="callBackMasterWI"></dialog-master-wi>
    <dialog-mold ref="refDialogMold"  @callBackData="callBackMold"></dialog-mold>
    <dialog-none-work-time ref="refNoneWorkTime"  @callBackData="callBackNonTime"></dialog-none-work-time>
    <dialog-map-user ref="refMapUser"  @callBackData="callBackMapUser"></dialog-map-user>
    <dialog-act-cavity ref="refDialogActCavity"  @callBackData="callBackActCavity"></dialog-act-cavity>
    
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
// import FreeItemDialog from "@/components/dialog/FreeItemDialog";
import DialogMasterWi from "@/components/part/40/70/4070050_pop01";
import DialogMold from "@/components/part/40/70/4070050_pop02";
import DialogNoneWorkTime from "@/components/part/40/70/4070050_pop03";
import DialogMapUser from "@/components/part/40/70/4070050_pop04";
import DialogActCavity from "@/components/part/40/70/4070050_pop05";
export default {
  layout: "default",
  middleware: "user",

  components: {
    CellGridTextField,
    CellGridSelect,
    CellGridCheckbox,
    CellGridDatePicker,
    ConfirmDialog,
    AlertDialog,
    DialogMasterWi,
    DialogMold,
    DialogNoneWorkTime,
    DialogMapUser,
    DialogActCavity
  },
  data: () => ({
    dataList: {
      lstFactory: [],
      lstLGroup: [],      
      lstProcess: [],
      lstWorkProcess: [],
      lstLine: [],
      lstLine2: [],
      lstWorkShift: [],
      lstWorkShift2: [],
      selectList:[],
      selectedDatas:[]
    },
    selectedTab: "1",
       
    model_Right: {
      ACTION: "",
      PK: "",
      TLG_PB_FACTORY_PK:"",
      INPUT_DATE: "",
      TLG_PB_LINEGROUP_PK: "",
      TLG_PB_LINE_PK: "",      
      TLG_PB_PROCESS_PK: "",
      TLG_PB_WORK_PROCESS_PK: "",
      WORK_SHIFT: "",
      ORDER_TYPE: "",
      ITEM: ""
    },

    txtTotalGoodQty: 0,
    txtTotalNGQty: 0,
    txtNoneTime: 0,
    txtPlanTime: 0,
  
    dataGrid2: [],

    visibleDetail: {
      BEGIN_QTY: false,
      BEGIN_AMOUNT: false,
      IN_QTY: false,
      IN_AMOUNT: false,
      OUT_QTY: false
    },

    objClick: "",

    gw_btnConfirm: { disabled: true, visibled: true },
    gw_btnAddNew: { disabled: true, visibled: true },
    gw_btnSave: { disabled: false, visibled: true },
    gw_btnDelete: { disabled: false, visibled: false },
    gw_btnDeleteDetail: { disabled: false, visibled: true },
    gw_btnSaveDetail: { disabled: false, visibled: true },
    gw_btnLoadStock: { disabled: false, visibled: true },
    gw_btnStock: { disabled: false, visibled: false },
    gw_btnFreeItem: { disabled: false, visibled: true },
    gw_btnProcCalcAdjQty: { disabled: true, visibled: true },
    gw_btnShowAllCol: { disabled: false, visibled: true, value: false },
    gw_btnLoadAdjDetail: { disabled: false, visibled: true },
    gw_btnAutoFill: { disabled: false, visibled: true },
    gw_btnMakeAdj: { disabled: false, visibled: true },

    cellDblClickGrdDetail: {}
  }),
  created() {
    /*TODO: */  

  },


  watch: {},
  mounted() {
    /*TODO: */
    let today = new Date();
    this.model_Right.INPUT_DATE = this._CurrentDate("-");
    this.LG_LST_4070050(["FACTORY", "", this.user.PK]);
    this.LG_LST_4070050(["LINEGROUP", "", this.user.PK]);
    this.LG_LST_4070050(["PROCESS", "", this.user.PK]);
    this.LG_LST_4070050(["WORKSHIFT", "", this.user.PK]);
    this.LG_LST_4070050(["ORDERTYPE", "", this.user.PK]);
    this.LG_LST_4070050(["LINE2", "", this.user.PK]);
    // this.LG_LST_4070050(["CONFIRM_YN", this.model_Right.TLG_PB_FACTORY_PK, this.user.PK]);
  },
  computed: {
    user() {
      return this.$store.getters["auth/user"];
    },
    limitHeight() {
      return this.windowHeight - 350;
    }
  },
  methods: {
    resetInputData() {
      this.model_Right = {
        ACTION: "",
        PK: "",
        SLIP_NO: "",
        INPUT_DATE: "",
        EVA_SLIP_NO: "",
        CHARGER_NM: this.user.USER_NAME,
        DESCRIPTION: "",
        CONFIRM_YN: "N",
        CCY: "",
        EX_RATE: 1,
        STATUS: "",
        CHARGER_PK: this.user.THR_ABEMP_PK
      };

      let today = new Date();

      this.model_Right.INPUT_DATE = this._CurrentDate("-");
      this.model_Right.CCY =
        this.dataList.lstCCY.length > 0 ? this.dataList.lstCCY[0].CODEKEY : "";

      this.dataGrid2 = [];

      // this.gw_btnConfirm.visibled = false;
      this.gw_btnSave.visibled = true;
      this.gw_btnDelete.visibled = false;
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
        this.dataGrid2.map((item, index) => {
          if(item.PK === pk) {
            this.$set(item, key, value)
            if(isModified && item.PK && item._rowstatus != "I") {
              item._rowstatus = "U";
            }
          }
        })
      },

    calTotalQty() {
      var total1 = 0;
      var total2 = 0;
      var total3 = 0;
      var total4 = 0;
      for (let i = 0; i < this.dataGrid2.length; i++) {
        total1 = total1 + Number(this.dataGrid2[i].GOOD_QTY);
        total2 = total2 + Number(this.dataGrid2[i].NG_QTY );
        total3 = total3 + Number(this.dataGrid2[i].WORK_TIME );
        total4 = total4 + Number(this.dataGrid2[i].NONE_WORK_TIME );
      }
      this.txtTotalGoodQty = total1;
      this.txtTotalNGQty = total2;
      this.txtPlanTime = total3;
      this.txtNoneTime = total4;
    },

    onClickButton(obj) {
      switch (obj) {
        case "btnSearch":
          this.$refs.grdDetail.instance.deselectAll();
          this.DSO_LG_4070050_1("select");
          break;       
        case "btnAddNew":
           this.$refs.refDialogMasterWi.dataGridMaster = [];
          this.$refs.refDialogMasterWi.dataGridDetail = [];
          this.$refs.refDialogMasterWi.dataGridSelect = [];
          this.$refs.refDialogMasterWi.dialogIsShow = true;
          // this.$refs.ref_4070051.dataGrid1 = [];
          // this.$refs.ref_4070051.dataGrid2 = [];
          break;
        case "btnSave":
          this.objClick = "btnSave";
          this.$refs.confirmDialog.showConfirm(
            this.$t("do_you_want_save")
          );
          break;
        case "btnDelete":
          this.objClick = "btnDelete";
          this.$refs.confirmDialog.showConfirm(
            this.$t("do_you_want_delete"),
            "warning"
          );
          break;       
             
        case "btnAgreeCF":                   
         if (this.objClick == "btnSave") {
            this.DSO_LG_4070050_1();          
          } else if (this.objClick == "btnDelete") {
            let arrRowSelected = this.$refs.grdDetail.instance.getSelectedRowsData();
            let isUpdate = false;
            for (let i = 0; i < arrRowSelected.length; i++) {
              if (this._hasValue(arrRowSelected[i].PK)) {
                let arrIdx = this.dataGrid2.findIndex(
                  e => e.PK == arrRowSelected[i].PK
                );
                this.dataGrid2[arrIdx]._rowstatus = "D";
                isUpdate = true;
              } else {
                let arrIdx = this.dataGrid2.findIndex(
                  e => e.RowID == arrRowSelected[i].RowID
                );
                this.dataGrid2.splice(arrIdx, 1);
              }
            }
            if (isUpdate) {
              this.DSO_LG_4070050_1();
            }
          } 
          break;        
      }
    },

    onChangeField(obj) {
      switch (obj) {     
        case "lstLGroup":
          this.LG_LST_4070050([
            "LINE",
            this.model_Right.TLG_PB_LINEGROUP_PK,
            this.user.PK
          ]);
          break;
        case "lstProcess":          
          this.LG_LST_4070050([
            "WORK_PROCESS",
            this.model_Right.TLG_PB_PROCESS_PK,
            this.user.PK
          ]);
          break;  
      }
    },

    onCellDblClickGrd2(_event) {      
      switch (_event.column.dataField) {
        case "MOLD_CODE":
          this.$refs.refDialogMold.dataGrid1 = [];           
          this.$refs.refDialogMold.gw_item_pk = _event.data.TLG_IT_ITEM_PK ;
          this.$refs.refDialogMold.dialogIsShow = true;
          this.cellDblClickGrdDetail = _event;
          break;
         case "ACT_CAVITY":
          if (_event.data.TLG_MA_MOLD_PK)
          {
          this.$refs.refDialogActCavity.dataGrid1 = [];           
          this.$refs.refDialogActCavity.gw_item_pk = _event.data.TLG_MA_MOLD_PK ;
          this.$refs.refDialogActCavity.gw_Item_Code.value = _event.data.MOLD_CODE ;
          this.$refs.refDialogActCavity.dialogIsShow = true;
          this.cellDblClickGrdDetail = _event;
          }
          else
          {
            this.showNotification("warning", "Information", "Pls select Mold first!");
          }
          break;  
        case "NONE_WORK_TIME":          
          if (_event.data.PK)
          {
            this.$refs.refNoneWorkTime.dataGrid1 = [];            
            this.$refs.refNoneWorkTime.dialogDate = _event.data.WORK_DT;     
            this.$refs.refNoneWorkTime.dialogShift = _event.data.WORK_SHIFT;     
            this.$refs.refNoneWorkTime.dialogLinePK = _event.data.TLG_PB_LINE_PK;     
            this.$refs.refNoneWorkTime.dialogWProcessPK = _event.data.WP_PK;     
            this.$refs.refNoneWorkTime.dialogItemPK = _event.data.TLG_IT_ITEM_PK;     
            this.$refs.refNoneWorkTime.dialogDailyInputPK = _event.data.PK;   
            this.$refs.refNoneWorkTime.dialogIsShow = true;    
            this.cellDblClickGrdDetail = _event;
          }
          else
          {
            this.showNotification("warning", "Information", "Pls save data first!");
          }

          break;    
          case "EMP_NAME":          
          if (_event.data.PK)
          {
            this.$refs.refMapUser.dataGrid1 = [];
            this.$refs.refMapUser.dialogIsShow = true;  
            this.$refs.refMapUser.dialogDate = _event.data.WORK_DT;     
            this.$refs.refMapUser.dialogShift = _event.data.WORK_SHIFT;     
            this.$refs.refMapUser.dialogLinePK = _event.data.TLG_PB_LINE_PK;     
            this.$refs.refMapUser.dialogWProcessPK = _event.data.WP_PK;     
            this.$refs.refMapUser.dialogItemPK = _event.data.TLG_IT_ITEM_PK;     
            this.$refs.refMapUser.dialogDailyInputPK = _event.data.PK;     
            this.cellDblClickGrdDetail = _event;
          }
          else
          {
            this.showNotification("warning", "Information", "Pls save data first!");
          }

          break;     
      }
    },    
    generateRowID() {
      return (
        Math.floor(Math.random() * 10000000000).toString(16) +
        "-" +
        Math.floor(Math.random() * 10000000000).toString(16) +
        "-" +
        Math.floor(Math.random() * 10000000000).toString(16) +
        "-" +
        new Date().getTime().toString()
      );
    },
    callBackMold(objData) {      
      if (objData) {
              this.$refs.grdDetail.instance.cellValue(this.cellDblClickGrdDetail.rowIndex,"TLG_MA_MOLD_PK", objData.TLG_MA_MOLD_PK);
              this.$refs.grdDetail.instance.cellValue(this.cellDblClickGrdDetail.rowIndex,"MOLD_CODE", objData.MOLD_CODE);
              this.$refs.grdDetail.instance.cellValue(this.cellDblClickGrdDetail.rowIndex,"_rowstatus", "U");
              this.$refs.grdDetail.instance.saveEditData();
      }
    },
    callBackActCavity(objData) {      
      if (objData) {
              this.$refs.grdDetail.instance.cellValue(this.cellDblClickGrdDetail.rowIndex,"ACT_CAVITY", objData.CAVITY_CODE);              
              this.$refs.grdDetail.instance.cellValue(this.cellDblClickGrdDetail.rowIndex,"_rowstatus", "U");
              this.$refs.grdDetail.instance.saveEditData();
      }
    },
    
    callBackMapUser(objData) {           
    },
    callBackNonTime(objData) {
           
    },
    callBackMasterWI(objData) {
      if (objData) {
        debugger
        objData.forEach(item => {
          let lineIndex = this.dataList.lstLine2.findIndex(p => p.CODEKEY == item.TLG_PB_LINE_PK);
          
          let insertRow = {};          
          insertRow.WORK_DT = this.model_Right.INPUT_DATE.replace(/-/g, "");
          insertRow.WORK_SHIFT = this.dataList.lstWorkShift2[0]["CODEKEY"];
          insertRow.WP_NM = item.WP_NAME;
          insertRow.WI_NO = item.WI_NO;
          
          insertRow.TLG_IT_ITEM_PK = item.TLG_IT_ITEM_PK;
          insertRow.ITEM_CODE = item.ITEM_CODE;
          insertRow.ITEM_NAME = item.ITEM_NAME;
          insertRow.GOOD_QTY =  item.BAL_QTY;
          insertRow.REF_TABLE_NAME =  item.TABLE_NM;
          insertRow.REF_TABLE_PK =  item.PK;
          insertRow.TLG_WI_PLAN_PK = item.PK;
          insertRow.TLG_PB_PROCESS_PK = item.TLG_PB_PROCESS_PK;
          insertRow.TLG_PB_LINE_PK = this.dataList.lstLine2[lineIndex]["CODEKEY"] ; // item.TLG_PB_LINE_PK;
          insertRow.TLG_WI_MASTER_M_V3_PK =  item.TLG_WI_MASTER_M_V3_PK;
          insertRow.TLG_WI_MASTER_D_V3_PK =  item.TLG_WI_MASTER_D_V3_PK;
          insertRow.TLG_WI_MASTER_D2_V3_PK = item.PK;
          insertRow.TLG_PRO_DAILY_INPUT_PK = item.TLG_PRO_DAILY_INPUT_PK;
          insertRow.TLG_SA_SALEORDER_D_PK = item.TLG_SA_SALEORDER_D_PK;          
          insertRow.LOT_NO = item.LOT_NO;
          insertRow.WP_PK = item.TLG_PB_WORK_PROCESS_PK;
          insertRow.TLG_PB_PROCESS_PK = item.TLG_PB_PROCESS_PK;
          insertRow.WP_NM = item.WP_NAME;
          insertRow._rowstatus = "I";
          insertRow.RowID = this.generateRowID();
          this.dataGrid2.unshift(insertRow);
        });
      }
    },
    callBackCurrentStock(objData) {
      if (objData) {
        objData.forEach(item => {
          let insertRow = {};
          insertRow.SEQ = this.dataGrid2.length + 1;
          insertRow.REF_NO = "";
          insertRow.ITEM_CODE = item.ITEM_CODE;
          insertRow.ITEM_NAME = item.ITEM_NAME;
          insertRow.UOM = item.UOM;
          insertRow.ITEM_BC = "";
          insertRow.STOCK_QTY = item.STOCK_QTY;
          insertRow.LOT_NO = item.LOT_NO;
          insertRow.PO_NO = item.PO_NO;
          insertRow.GRADE = item.GRADE;
          insertRow.WHLOC_ID = item.LOC_NAME;
          insertRow.DESCRIPTION = "";
          insertRow.TLG_SA_STOCK_EVAL_M_PK = this.model_Right.PK;
          insertRow.TLG_PB_PROCESS_PK = item.TLG_PB_PROCESS_PK;
          insertRow.TLG_IT_ITEM_PK = item.TLG_IT_ITEM_PK;
          insertRow._rowstatus = "I";
          insertRow.RowID = this.generateRowID();
          this.dataGrid2.unshift(insertRow);
        });
      }
    },  
    initNewRow(e) {
      e.data._rowstatus = "I";
    },
    rowInserted(e) {
      this.dataGrid2.unshift(e.data);
      this.dataGrid2.pop();
    },
    
    checkUpdated(e) {
      if (!e.cancel) {
        if (e.data._rowstatus !== "I") {
          e.data._rowstatus = "U";
        }       
      }
    },   
    /*NOTE: */
    async DSO_LG_4070050_1(action = "update") {
      //const dataIsModified = this.dataGrid2.some(x => x._rowstatus !== "")
      
      this.$refs.grdDetail.instance.saveEditData();
      const dso = {
        type: "grid",
        selpro: "LG_SEL_4070050_1",
        updpro: "LG_UPD_4070050_1",
        para: [
            this.model_Right.TLG_PB_LINEGROUP_PK,
            this.model_Right.TLG_PB_LINE_PK,
            this.model_Right.TLG_PB_PROCESS_PK,
            this.model_Right.TLG_PB_WORK_PROCESS_PK,
            this.model_Right.INPUT_DATE.replace(/-/g, ""),            
            this.model_Right.WORK_SHIFT ,
            this.model_Right.ITEM, 
            this.model_Right.ORDER_TYPE
          ],
        elname: [
          "_rowstatus",
          "PK",
          "WORK_DT",
          "WORK_SHIFT",
          "WP_NM",
          "TLG_PB_LINE_PK",
          "TLG_IT_ITEM_PK",
          "ITEM_CODE",
          "ITEM_NAME",
          "GOOD_QTY",
          "NG_QTY",
          "EMP_NAME",
          "MACHINE_CT",
          "TOTAL_CT",
          "MACHINE_STD_TIME",
          "TOTAL_STD_TIME",
          "WORK_TIME",
          "NONE_WORK_TIME",
          "TLG_MA_MOLD_PK",
          "MOLD_CODE",
          "ACT_CAVITY",
          "ATT2",
          "ATT3",
          "ATT4",
          "ATT5",
          "OPERATING_RATE",
          "PERFORMANCE_OEE",
          "OK_QTY_RATE",
          "ATT1",
          "WI_NO",
          "LOT_NO",
          "TLG_WI_PLAN_PK",
          "REF_TABLE_NAME",
          "REF_TABLE_PK",
          "TLG_SA_SALEORDER_D_PK",
          "TLG_WI_MASTER_M_V3_PK",
          "TLG_WI_MASTER_D_V3_PK",
          "TLG_PRO_DAILY_INPUT_PK",
          "WP_PK",
          "TLG_PB_PROCESS_PK",
          "CHARGER_NM"
        ],
        data: this.dataGrid2
      };
      this.dataGrid2 = await this._dsoCall(dso, action, true);
      //this.$refs.grdDetail.instance.clearSelection();
      this.calTotalQty();
      // if (action == "update") {
      //   this.DSO_LG_4070050_1("select");
      // }
    },
   
    onEndEditGrid(e) {
      // debugger
      //   var _col = e.newData;
      //   var _row = this.$refs.grdDetail.instance.getRowIndexByKey(e.key);
      //   if(this.hasValue(_col.CHECK_QTY)){
      //    var _amt = _col.CHECK_QTY + 11;
      //    this.$refs.grdDetail.instance.cellValue(_row,"ADJUST_QTY",_amt);
      //    //this.$refs.grdDetail.instance.saveEditData();
      //     alert(2);
      //   }else{
      //     alert(1);
      //   }
    },
    onCellPrepared(e) {
      if (e.rowType == "data" && e.column.dataField == "CHECK_QTY") {
        let colorEnableEdit =
          this.model_Right.STATUS == "APPROVED" ? "" : "#E6EE9C";
        //this.$refs.grdDetail.instance.getCellElement(e.rowIndex,"EX_QTY").style.backgroundColor = colorEnableEdit;
        e.cellElement.style.backgroundColor = colorEnableEdit;
      }
    },   
    onRowPrepared(e) {
      if (e.rowType == "data") {
      }
    },
      
    /*NOTE: */
    LG_PRO_4070050(_param) {
      this.isProcessing = true;
      for (let i = 0; i < _param.length; i++) {
        if (!this._hasValue(_param[i])) {
          _param[i] = "";
        }
      }
      this.$axios
        .$post("dso/callproc", {
          proc: "LG_PRO_4070050",
          para: _param
        })
        .then(res => {
          if (res.success) {
            if (res.data.length) {
              let msg = res.data[0].RTN_MSG;
              this.showNotification("Finished!", this.$t('notifi_information'), msg);
              this.DSO_LG_4070050_2([this.model_Right.PK]);
            }
          } else {
            this.$refs.alertDialog.showAlert(
              "error",
              "Error Occurs",
              res.message.split("\n")[0]
            );
          }
        })
        .catch(e => {
          this.$refs.alertDialog.showAlert("error", "Error Occurs", e.message);
        })
        .then(() => {
          this.isProcessing = false;
        });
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
    /*NOTE: */
    async LG_LST_4070050(_param) {
      const dso = {
        type: "list",
        selpro: "LG_LST_4070050",
        para: _param
      };
      switch (_param[0]) {
        case "FACTORY":
          this.dataList.lstFactory = await this._dsoCall(dso, "select", false);
          //this.dataList.lstFactory.unshift({ CODEKEY: "", CODEDESC: "All" });
          if (this.dataList.lstFactory.length > 0) {
            this.model_Right.TLG_PB_FACTORY_PK = this.dataList.lstFactory[0]["CODEKEY"];
          }          
          break;
        case "LINEGROUP":
          this.dataList.lstLGroup = await this._dsoCall(dso,"select",false);
          this.dataList.lstLGroup.unshift({ CODEKEY: "", CODEDESC: "All" });          
          this.model_Right.TLG_PB_LINEGROUP_PK = "";
          this.onChangeField("lstLGroup");
          break;    
        case "LINE":
          this.dataList.lstLine = await this._dsoCall(dso, "select", false);                  
          this.dataList.lstLine.unshift({ CODEKEY: "", CODEDESC: "All" });
          this.model_Right.TLG_PB_LINE_PK = "";
          // if (this.dataList.lstLine.length > 0) {
          //     this.model_Right.TLG_PB_LINE_PK = this.dataList.lstLine[0]["CODEKEY"];

          // }
          break;
         case "LINE2":          
          this.dataList.lstLine2 = await this._dsoCall(dso, "select", false);          
          break;  
        case "PROCESS":
          this.dataList.lstProcess = await this._dsoCall(dso, "select", false);
          this.dataList.lstProcess.unshift({ CODEKEY: "", CODEDESC: "All" });
          this.model_Right.TLG_PB_PROCESS_PK = "";          
          break;
        case "WORK_PROCESS":
          this.dataList.lstWorkProcess = await this._dsoCall(dso, "select", false);
          this.dataList.lstWorkProcess.unshift({ CODEKEY: "", CODEDESC: "All" });    
          this.model_Right.TLG_PB_WORK_PROCESS_PK =""         ;                                 
          break;  
        case "WORKSHIFT":
          this.dataList.lstWorkShift = await this._dsoCall(dso, "select", false);
          this.dataList.lstWorkShift2 =  await this._dsoCall(dso, "select", false);
          this.dataList.lstWorkShift.unshift({ CODEKEY: "", CODEDESC: "" });                    
          this.model_Right.WORK_SHIFT = "";          
          break;
        case "ORDERTYPE":
          this.dataList.lstOrderType = await this._dsoCall(dso, "select", false);
          this.dataList.lstOrderType.unshift({ CODEKEY: "", CODEDESC: "" });                    
          this.model_Right.ORDER_TYPE = "";          
          break;  
      }
    }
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
