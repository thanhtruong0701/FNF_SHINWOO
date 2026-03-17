<template>
  <v-container fluid class="px-0 pt-0" v-resize="onResize">
    <v-row no-gutters>
      <v-col cols="3" class="pa-0">
        <v-card class="pa-2 pt-0">
          <v-row>
             <v-col md="4">
              <date-picker :inputValue="model_Left.v_FromDt" :label="$t('from_date')" @returnValue="model_Left.v_FromDt = $event" placeholder=" "></date-picker>              
            </v-col>         
            <v-col md="1">~</v-col>
            <v-col md="4">
              <date-picker :inputValue="model_Left.v_ToDt" :label="$t('to_date')" @returnValue="model_Left.v_ToDt = $event" placeholder=" "></date-picker>
            </v-col>           
            <v-col md="3">
              <v-btn icon tile dark :color="currentTheme" @click="onClickButton('btnSearch')">
                <v-icon>mdi-magnify</v-icon>
              </v-btn>
            </v-col>
          </v-row>
          <v-row>
            <v-col md="12" class="pt-0">
              <v-select
                id="lstCompanySearch"
                v-model="model_Left.v_Company"
                :label="$t('company')"
                :items="dataList.lstCompany"
                item-value="PK"
                item-text="TEXT"
                @change="onChangeField('lstCompanySearch')"
                dense
                cache-items
                hide-details
              />
            </v-col>
          </v-row>
          <v-row>
            <v-col md="12" class="pt-0">
              <v-select
                id="lstWHSearch"
                v-model="model_Left.v_WHSearch"
                :label="$t('warehouse')"
                :items="dataList.lstWarehouseSearch"
                item-value="PK"
                item-text="TEXT"                
                dense
                hide-details
              />
            </v-col>
          </v-row>          
          <v-row>
            <v-col md="9" class="pt-0">
              <v-text-field
                :label="$t('slip_no_search')"
                v-model="model_Left.v_slip_no"
                clearable
                dense
                hide-details
              />
            </v-col>
            <v-col md="3" class="pt-0">
              <v-checkbox
                dense
                hide-details
                class="mt-0"
                :color="currentTheme"
                :label="$t('user_yn')"
                v-model="model_Left.v_user_yn"
              />
            </v-col>
          </v-row>
          <v-row>
            <v-col cols="12">
              <DxDataGrid
                column-resizing-mode="widget"
                key-expr="PK"
                ref="grdSearch"
                :allow-column-resizing="true"
                :cache-enabled="false"
                :column-auto-width="$vuetify.breakpoint.smAndDown"
                :data-source="dataGrid1"
                :height="limitHeight"
                :no-data-text="$t('no_data', 'common')"
                :show-borders="true"
                :show-column-lines="true"
                :show-row-lines="true"
                :onRowClick="onRowClickGrd1"
              >
                <DxColumn
                  data-field="SLIP_NO"
                  :caption="$t('grd1_slip_no')"
                  data-type="string"
                  :allow-editing="false"
                  width="80"
                  css-class="cell-align-left"
                />
                <DxColumn
                  data-field="STOCK_DATE"
                  :caption="$t('grd1_date')"
                  data-type="date"
                  format="yyyy-MM-dd"
                  :allow-editing="false"
                  width="80"
                  css-class="cell-align-center"
                />
                 <DxColumn
                  data-field="ADJUST_YN"
                  :caption="$t('grd1_adjust_yn')"
                  data-type="string"
                  :allow-editing="false"
                  width="60"
                  css-class="cell-align-left"
                />
                <DxColumn
                  data-field="WH_NAME"
                  :caption="$t('grd1_whname')"
                  data-type="string"
                  :allow-editing="false"
                  width="150"
                  css-class="cell-align-left"
                />
                <DxColumn
                  data-field="COMPANY"
                  :caption="$t('grd1_company')"
                  data-type="string"
                  :allow-editing="false"
                  :visible="false"
                  width="120"
                  css-class="cell-align-left"
                />
                <DxSelection mode="single" show-check-boxes-mode="none" />
              </DxDataGrid>
            </v-col>
          </v-row>
        </v-card>
      </v-col>
      <v-col cols="9" class="pa-1">        
        <v-row no-gutters>
          <v-col cols="12">
            <v-card class="pa-2 pt-0">
              <v-row align="center" justify="space-between">
                <v-col md="2">
                  <v-text-field
                    :label="$t('slip_no')"
                    v-model="modelMaster.SLIP_NO"
                    :disabled="true"
                    background-color="#CFD8DC"
                    clearable
                    dense
                    hide-details
                  />
                </v-col>
               
                <v-col class="px-0" md="1" align="center">
                  <b style="color:red; ">{{$t(modelMaster.STATUS)}}</b>
                </v-col>
                <v-col md="6" style="text-align:right">
                  <v-tooltip bottom>
                    <template v-slot:activator="{ on }">
                      <v-btn
                        icon
                        tile
                        v-show="gw_btnSave.visibled"
                        :color="currentTheme"
                        :disabled="modelMaster.btnSave"
                        @click="onClickButton('btnAddNew')"
                        v-on="on"
                      >
                        <v-icon>mdi-plus-box</v-icon>
                      </v-btn>
                    </template>
                    <span>{{ $t("new", "common") }}</span>
                  </v-tooltip>
                  <v-tooltip bottom>
                    <template v-slot:activator="{ on }">
                      <v-btn
                        icon
                        tile
                        v-show="gw_btnSave.visibled"
                        color="success"
                        :disabled="modelMaster.btnSave"
                        @click="onClickButton('btnSave')"
                        v-on="on"
                      >
                        <v-icon>mdi-content-save</v-icon>
                      </v-btn>
                    </template>
                    <span>{{ $t("save", "common") }}</span>
                  </v-tooltip>
                  <v-tooltip bottom>
                    <template v-slot:activator="{ on }">
                      <v-btn
                        icon
                        tile
                        :color="currentTheme"
                        :disabled="modelMaster.btnDelete"
                        @click="onClickButton('btnDelete')"
                        v-on="on"
                      >
                        <v-icon>mdi-delete</v-icon>
                      </v-btn>
                    </template>
                    <span>{{ $t("delete", "common") }}</span>
                  </v-tooltip>
                  <v-btn
                    ripple
                    text
                    small
                    v-show="gw_btnLoadStock.visibled"
                    @click="onClickButton('btnLoadStock')"
                    :color="currentTheme"
                    :disabled="modelMaster.ADJUST_YN == 'Y'"
                  >{{this.$t('btn_loadstock')}}</v-btn>
                  
                   <v-btn
                    ripple
                    text
                    small
                    v-show="gw_btnMakeAdj.visibled"
                    @click="onClickButton('btnMakeAdj')"
                    :color="currentTheme"
                    :disabled="modelMaster.ADJUST_YN == 'Y'"
                  >{{this.$t('btn_makeadj')}}</v-btn>
                  
                  <v-btn                    
                    ripple
                    text
                    small
                    @click="onClickButton('btnCancelAdj')"
                    :color="currentTheme"
                    :disabled="modelMaster.ADJUST_YN != 'Y'"
                  >{{this.$t('btn_canceladj')}}</v-btn>
                </v-col>
                <v-col md="2" class="pt-0">
                  <v-select
                    v-model="modelMaster.LIST_REPORT"
                    :label="$t('list_report')"
                    item-value="CODEKEY"
                    item-text="CODEDESC"
                    :items="dataList.lstReport"                  
                    dense
                    hide-details
                  />    
                  </v-col>
                <v-col md="1" class="pt-0">  
                  <v-tooltip bottom>
                    <template v-slot:activator="{ on }">
                      <v-btn
                        icon
                        tile
                        color="success"
                        :disabled="isProcessing"                        
                        @click="onClickButton('btnPrint')"
                        v-on="on"
                      >
                        <v-icon>mdi-file-excel</v-icon>
                      </v-btn>
                    </template>
                    <span>{{ $t("export_excel", "common") }}</span>
                  </v-tooltip>
                </v-col>
              </v-row>
              <v-row align="center" justify="space-between">
                 <v-col md="3">            
                   <date-picker :inputValue="modelMaster.STOCK_DATE" @returnValue="modelMaster.STOCK_DATE = $event"  :label="$t('slip_date')" :disabled="isProcessing" /> 
                 </v-col>                 
                <v-col md="4" class="pt-0">
                  <v-select
                    v-model="modelMaster.TLG_IN_WAREHOUSE_PK"
                    :label="$t('warehouse')"
                    item-value="PK"
                    item-text="TEXT"
                    :items="dataList.lstWarehouse"
                    @change="onChangeField('lstWareHouse')"
                    dense
                    hide-details
                  />
                </v-col>
                <v-col md="5" class="pt-0">
                  <v-text-field
                    v-model="modelMaster.CHARGER_NM"
                    :label="$t('charger_nm')"
                    :disabled="true"
                    background-color="#CFD8DC"
                    clearable
                    dense
                    hide-details
                  />
                </v-col>
              </v-row>
              <v-row align="center" justify="space-between">
                <v-col md="3" class="pt-0">
                   <v-text-field
                    v-model="modelMaster.CRT_TIME"
                    :label="$t('create_time')"
                    :disabled="true"
                    background-color="#CFD8DC"
                    clearable
                    dense
                    hide-details
                  />
                </v-col>
                <v-col md="4" class="pt-0">
                   <v-text-field
                    v-model="modelMaster.ADJUST_TIME"
                    :label="$t('adjust_time')"
                    :disabled="true"
                    background-color="#CFD8DC"
                    clearable
                    dense
                    hide-details
                  />
                </v-col>
                <v-col md="5" class="pt-0">
                  <v-text-field
                    v-model="modelMaster.DESCRIPTION"
                    :label="$t('description')"
                    clearable
                    dense
                    hide-details
                  />
                </v-col>
              </v-row>
              <v-row align="center" justify="space-between" class="pt-0">               
                <v-col md="2" class="pt-0">
                  <v-text-field
                    :label="$t('slip_no_search')"
                    v-model="modelMaster.v_item_search"
                    clearable
                    dense
                    hide-details
                  />
                </v-col>
                <v-col md="1"  class="pt-0">
                  <v-btn
                    icon
                    tile
                    dark
                    :color="currentTheme"
                    :disabled="isProcessing"
                    @click="onClickButton('btnSearDetail')"
                  >
                    <v-icon>mdi-magnify</v-icon>
                  </v-btn>
                </v-col>
                <v-col md="2" class="pt-0">
                  <v-text-field
                    dense
                    hide-details
                    disabled
                    :label="$t('total_stock_qty')"                   
                    :value="txtTotalStockQty |  formatNumber(2)"
                    @input="value => txtTotalStockQty = value"
                  ></v-text-field>
                </v-col>
                <v-col md="2" class="pt-0">
                  <v-text-field
                    dense
                    hide-details
                    disabled
                    :label="$t('total_check_qty')"
                    :value="txtTotalCheckQty |  formatNumber(2)"
                    @input="value => txtTotalCheckQty = value"
                  ></v-text-field>
                </v-col>
                 <v-col md="1" class="pt-0">                 
                </v-col>
                <v-col md="4" class="pt-0" align="right">
                  
                  <v-tooltip bottom>
                    <template v-slot:activator="{ on }">
                      <v-btn
                        icon
                        tile
                        v-show="gw_btnSaveDetail.visibled"
                        color="success"
                        :disabled="modelMaster.ADJUST_YN == 'Y'"
                        @click="onClickButton('btnSaveDetail')"
                        v-on="on"
                      >
                        <v-icon>mdi-content-save</v-icon>
                      </v-btn>
                    </template>
                    <span>{{$t('btn_save')}}</span>
                  </v-tooltip>

                  <v-btn
                    ripple
                    text
                    small
                    v-show="gw_btnFreeItem.visibled"
                    @click="onClickButton('btnFreeItem')"
                    :color="currentTheme"
                    :disabled="modelMaster.ADJUST_YN == 'Y'"
                  >{{this.$t('btn_freeitem')}}</v-btn>

                  <v-btn
                    ripple
                    text
                    small
                    v-show="gw_btnDeleteDetail.visibled"
                    @click="onClickButton('btnDeleteDetail')"
                    :color="currentTheme"
                    :disabled="modelMaster.ADJUST_YN == 'Y'"
                  >{{this.$t('btn_delete_item')}}</v-btn>
                  <v-btn
                    ripple
                    text
                    small
                    v-show="gw_btnDeleteAll.visibled"
                    @click="onClickButton('btnDeleteAll')"
                    :color="currentTheme"
                    :disabled="modelMaster.ADJUST_YN == 'Y'"
                  >{{this.$t('btn_delete_all')}}</v-btn>
                 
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
                    :show-row-lines="true"
                    :onCellDblClick="onCellDblClickGrd2"
                    @init-new-row="initNewRow"
                    @row-inserted="rowInserted"
                    @row-updated="checkUpdated"
                    :onCellPrepared="onCellPrepared"
                    :onRowUpdating="onEndEditGrid"
                  >
                    <DxColumn data-field="TLG_IT_ITEM_PK" :allow-editing="false" :visible="false" />
                    <DxColumn
                      data-field="ITEM_CODE"
                      :caption="$t('grd2_item_code')"
                      data-type="string"
                      :allow-editing="false"
                      width="100"
                      css-class="cell-align-left"
                    />
                    <DxColumn
                      data-field="ITEM_NAME"
                      :caption="$t('grd2_item_name')"
                      data-type="string"
                      :allow-editing="false"
                      width="220"
                      css-class="cell-align-left"
                    />
                    <DxColumn
                      data-field="UOM"
                      :caption="$t('grd2_uom')"
                      data-type="string"
                      :allow-editing="false"
                      width="60"
                      css-class="cell-align-left"
                    />
                    <DxColumn
                      data-field="BEGIN_QTY"
                      :caption="$t('grd2_begin_qty')"
                      data-type="number"
                      format="###,###,###"
                      :allow-editing="true"
                      width="100"
                      css-class="cell-align-right"
                    />
                    <DxColumn
                      data-field="IN_QTY"
                      :caption="$t('grd2_in_qty')"
                      data-type="number"
                      format="###,###,###"
                      :allow-editing="true"
                      width="100"
                      css-class="cell-align-right"
                    />
                    <DxColumn
                      data-field="OUT_QTY"
                      :caption="$t('grd2_out_qty')"
                      data-type="number"
                      format="###,###,###"
                      :allow-editing="true"
                      width="100"
                      css-class="cell-align-right"
                    />
                    <DxColumn
                      data-field="STOCK_QTY"
                      :caption="$t('grd2_stock_qty')"
                      data-type="number"
                      format="###,###,###"
                      :allow-editing="false"
                      width="100"
                      css-class="cell-align-right"
                    />
                    <DxColumn
                      data-field="CHECK_QTY"
                      :caption="$t('grd2_check_qty')"
                      data-type="number"
                      format="###,###,###"
                      :allow-editing="true"
                      width="100"
                      css-class="cell-align-right"
                    />
                    <DxColumn
                      data-field="ADJUST_QTY"
                      :caption="$t('grd2_adjust_qty')"
                      data-type="number"
                      format="###,###,###"
                      :allow-editing="true"
                      width="100"
                      css-class="cell-align-right"
                    />
                    <DxColumn
                      data-field="DESCRIPTION"
                      :caption="$t('grd2_description')"
                      data-type="string"
                      :allow-editing="true"
                      width="150"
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
    <free-item-dialog ref="refFreeItemDialog" @callBackData="callBackFreeItem"></free-item-dialog>   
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
import CostCenterDialog from "@/components/dialog/CostCenterDialog";
import FreeItemDialog from "@/components/dialog/FreeItemDialog";
import DatePicker from '@/components/control/DatePicker';
export default {
  layout: "default",
  middleware: "user",

  components: {
    'date-picker': DatePicker,
    CellGridTextField,
    CellGridSelect,
    CellGridCheckbox,
    CellGridDatePicker,
    ConfirmDialog,
    AlertDialog,
    FreeItemDialog,
    CostCenterDialog 
  },
  data: () => ({
    dataList: {
      lstCompany: [],
      lstWarehouse: [],
      lstWarehouseSearch: [],   
      lstSlipType: [],
      lstReport: [],
      selectList:[],
      selectedDatas:[]
    },
    isShowMess: "N",
    isReloadStock: "N",
    make_adjust_yn: "N",
    selectedTab: "1",
    model_Left: {
      v_FromDt: "",
      v_ToDt: "",
      v_Company: "",
      v_WHSearch: "",
      v_slip_no: "",
      v_user_yn: true,
    },

    modelMaster: {
      ACTION: "",
      PK: "",
      SLIP_NO: "",
      STOCK_DATE: "",
      CHARGER_PK: "",
      CHARGER_NM: "",
      STATUS: "",
      TLG_IN_WAREHOUSE_PK: "0", 
      DESCRIPTION: "" ,
      TCO_COMPANY_PK: "",  
      ADJUST_YN: "",
      CRT_TIME: "",
      ADJUST_TIME: "",
      v_item_search:"",
      LIST_REPORT:""  
    },

    txtTotalStockQty: 0,
    txtTotalCheckQty: 0,
    model_Adj: {
      v_item_search: "",
      chkCheckAll1: false
    },
    model_ViewAdj: {
      v_item_search3: ""
    },

    dataGrid1: [],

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
    gw_btnUnConfirm: { disabled: true, visibled: true },
    gw_btnSave: { disabled: false, visibled: true },
    gw_btnDelete: { disabled: false, visibled: false },
    gw_btnDeleteDetail: { disabled: false, visibled: true },
    gw_btnDeleteAll:{ disabled: false, visibled: true },
    gw_btnSaveDetail: { disabled: false, visibled: true },
    gw_btnLoadStock: { disabled: false, visibled: true },
    gw_btnStock: { disabled: false, visibled: false },
    gw_btnFreeItem: { disabled: false, visibled: true },
    gw_btnProcCalcAdjQty: { disabled: true, visibled: true },
    gw_btnShowAllCol: { disabled: false, visibled: true, value: false },
    gw_btnMakeAdj: { disabled: false, visibled: true },

    cellDblClickGrdDetail: {}
  }),
  created() {
    /*TODO: */
    this.getCompany([this.user.PK]);
  },


  watch: {},
  mounted() {
    /*TODO: */
    let today = new Date();
    this.model_Left.v_FromDt = this._formatYYYYMM(today, "-") + "-01";
    this.model_Left.v_ToDt = this._CurrentDate("-");
    this.modelMaster.CHARGER_PK = this.user.THR_ABEMP_PK;
    this.modelMaster.CHARGER_NM = this.user.USER_NAME;
    this.modelMaster.STOCK_DATE = this._CurrentDate("-");
    this.modelMaster.INPUT_DT = this._CurrentDate("-");
    this.modelMaster.INPUT_HOUR =
      (today.getHours() < 10 ? "0" + today.getHours() : today.getHours()) +
      ":" +
      (today.getMinutes() < 10 ? "0" + today.getMinutes() : today.getMinutes());

    //this.LG_LST_5050010(["COMPANY", "", this.user.PK]);
    this.LG_LST_5050010(["LISTREPORT", this.model_Left.v_Company, this.user.PK]);
    // this.LG_LST_5050010(["CONFIRM_YN", this.model_Left.v_Company, this.user.PK]);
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
      this.modelMaster = {
        ACTION: "",
        PK: "",
        SLIP_NO:  "***New Voucher***",
        STOCK_DATE: "",
        CHARGER_NM: this.user.USER_NAME,
        DESCRIPTION: "",
        ADJUST_YN: "N",
        CRT_TIME: "",
        ADJUST_TIME: "",
        STATUS: "",
        CHARGER_PK: this.user.THR_ABEMP_PK
      };

      let today = new Date();

      this.modelMaster.STOCK_DATE = this._CurrentDate("-");
      this.modelMaster.TLG_IN_WAREHOUSE_PK = this.dataList.lstWarehouse.length > 0 ? this.dataList.lstWarehouse[0].PK : "";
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
        this.dataGrid3.map((item, index) => {
          if(item.PK === pk) {
            this.$set(item, key, value)
            if(isModified && item.PK && item._rowstatus != 'i') {
              item._rowstatus = "u";
            }
          }
        })
      },

    calTotalQty() {
      var total1 = 0;
      var total2 = 0;
      for (let i = 0; i < this.dataGrid2.length; i++) {
        total1 = total1 + Number(this.dataGrid2[i].STOCK_QTY);
        total2 = total2 + Number(this.dataGrid2[i].CHECK_QTY);
      }
      this.txtTotalStockQty = total1;
      this.txtTotalCheckQty = total2;
    },

    onClickButton(obj) {
      switch (obj) {
        case "btnSearch":
          this.$refs.grdSearch.instance.deselectAll();
          this.DSO_GRD_5050010([
            this.model_Left.v_FromDt.replace(/-/g, ""),
            this.model_Left.v_ToDt.replace(/-/g, ""),
            this.model_Left.v_WHSearch,
            this.model_Left.v_slip_no,
            this.user.THR_ABEMP_PK,
            this.model_Left.v_user_yn ? "Y" : "N",
            this.model_Left.v_Company,
            this.user.PK
          ]);
          break;
        case "btnSearchAdjMaster":
          this.$refs.grdAdjMaster02.instance.deselectAll();
          this.DSO_SEL_5050010_4([
            this.modelMaster.PK,
            this.model_ViewAdj.v_item_search3
          ]);
          break;
        case "btnAddNew":
          this.resetInputData();
          this.modelMaster.ACTION = "INSERT";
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
        case "btnConfirm":
          this.objClick = "btnConfirm";
          if (this.modelMaster.PK != "") {
            this.$refs.confirmDialog.showConfirm(
              this.$t("do_you_want_confirm"),
              "warning"
            );
          } else {
            this.showNotification("danger", this.$t('notifi_select_slip'), "");
          }
          break;
        case "btnUnConfirm":
          this.objClick = "btnUnConfirm";
          if (this.modelMaster.PK != "") {
            this.$refs.confirmDialog.showConfirm(
              this.$t("do_you_want_unconfirm"),
              "warning"
            );
          } else {
            this.showNotification("danger", this.$t('notifi_select_slip'), "");
          }
          break;
        case "btnPrint":
          this.objClick = "btnPrint";
          break;
        case "btnDeleteDetail":
          this.objClick = "btnDeleteDetail";
          this.$refs.confirmDialog.showConfirm(
            this.$t("do_you_want_delete"),
            "warning"
          );
          break;
        case "btnDeleteAll":
          this.objClick = "btnDeleteAll";
          this.$refs.confirmDialog.showConfirm(
            this.$t("do_you_want_delete_all_item"),
            "warning"
          );
          break;  
        case "btnProcCalcAdjQty":
          for (let i = 0; i < this.dataGrid2.length; i++) {
            var dStockQty = Number(this.dataGrid2[i].STOCK_QTY);
            var dCheckQty = Number(this.dataGrid2[i].CHECK_QTY);

            var dAdjust = Number(dCheckQty) - Number(dStockQty);

            this.dataGrid2[i].ADJUST_QTY = dAdjust;
          }
          break;
        case "btnLoadStock":
          this.objClick = "btnLoadStock";
          if (this.modelMaster.PK != "") {
            for (let i = 0; i < this.dataGrid2.length; i++) {
              if (this.dataGrid2[i].PK == "") {
                this.showNotification(
                  "danger",
                  $t('notifi_save_detail'),
                  "",
                  10000
                );
                return false;
              }
            }
            this.$refs.confirmDialog.showConfirm(
              this.$t("do_you_want_load_stock")
            );
          } else {
            this.showNotification("danger", this.$t('notifi_save_slip'), "", 10000);
            return false;
          }

          break;
        case "btnFreeItem":
           if (this.modelMaster.PK != "") {
            this.$refs.refFreeItemDialog.dialogIsShow = true;
            this.$refs.refFreeItemDialog.dataGrid1 = [];
            this.$refs.refFreeItemDialog.dataGrid2 = [];
           }
           else {
            this.showNotification("danger", this.$t('notifi_save_slip'), "", 10000);
            return false;
          }
          break;

        case "btnSaveDetail":
          this.objClick = "btnSaveDetail";
          this.$refs.confirmDialog.showConfirm(this.$t('do_you_want_save'));
          break;
        case "btnSearDetail":
          this.DSO_LG_5050010_2("select");
          break;    
        case "btnMakeAdj":       
           if (this.modelMaster.PK != "") {
              this.objClick = "btnMakeAdj";
              this.$refs.confirmDialog.showConfirm(
                this.$t("do_you_want_makeadj")
              );
            } else {
              this.showNotification("danger",  this.$t('notifi_select_slip'), "");
            }          
          break;       
        case "btnCancelAdj":                             
           if (this.modelMaster.PK != "") {
              this.objClick = "btnCancelAdj";
              this.$refs.confirmDialog.showConfirm(
                this.$t("do_you_want_canceladj")
              );
            } else {
              this.showNotification("danger",  this.$t('notifi_select_slip'), "");
            }          
          break;    
          break;
        case "btnAgreeCF":
          if (this.objClick == "btnSave" || this.objClick == "btnDelete") {
            if (this.objClick == "btnSave") {
              if (this.modelMaster.PK == "") {
                this.modelMaster.ACTION = "INSERT";
              } else {
                this.modelMaster.ACTION = "UPDATE";
              }
            } else {
              this.modelMaster.ACTION = "DELETE";
            }
            this.LG_UPD_5050010_1([
              this.modelMaster.ACTION,
              this.modelMaster.PK,
              this.modelMaster.SLIP_NO,
              this.modelMaster.STOCK_DATE.replace(/-/g, ""),
              this.modelMaster.CHARGER_PK,
              this.modelMaster.CHARGER_NM,
              this.modelMaster.STATUS,
              this.modelMaster.TLG_IN_WAREHOUSE_PK,
              this.modelMaster.DESCRIPTION,
              this.modelMaster.TCO_COMPANY_PK,
              this.modelMaster.ADJUST_YN,
              this.modelMaster.CRT_TIME,
              this.modelMaster.ADJUST_TIME
            ]);
          } else if (this.objClick == "btnLoadStock") {
            this.LG_PRO_5050010([
              this.modelMaster.PK,
              this.modelMaster.TLG_IN_WAREHOUSE_PK
            ]);
          } else if (this.objClick == "btnSaveDetail") {
            this.DSO_LG_5050010_2();
          } else if (this.objClick == "btnMakeAdj") {
            this.LG_PRO_5050010_3([this.modelMaster.PK, this.modelMaster.TLG_IN_WAREHOUSE_PK,  "ADJUST"]);
          } else if (this.objClick == "btnCancelAdj") {
            this.LG_PRO_5050010_3([this.modelMaster.PK, this.modelMaster.TLG_IN_WAREHOUSE_PK, "CANCEL"]);
          } else if (this.objClick == "btnDeleteAll") {
            this.LG_PRO_5050010_DEL([this.modelMaster.PK, this.modelMaster.TLG_IN_WAREHOUSE_PK]);  
          } else if (this.objClick == "btnDeleteDetail") {
            let arrRowSelected = this.$refs.grdDetail.instance.getSelectedRowsData();
            let isUpdate = false;
            for (let i = 0; i < arrRowSelected.length; i++) {
              if (this._hasValue(arrRowSelected[i].PK)) {
                let arrIdx = this.dataGrid2.findIndex(
                  e => e.PK == arrRowSelected[i].PK
                );
                this.dataGrid2[arrIdx]._rowstatus = "d";
                isUpdate = true;
              } else {
                let arrIdx = this.dataGrid2.findIndex(
                  e => e.RowID == arrRowSelected[i].RowID
                );
                this.dataGrid2.splice(arrIdx, 1);
              }
            }
            if (isUpdate) {
              this.DSO_LG_5050010_2();
            }
          } 
          break;       
      }
    },

    onChangeField(obj) {
      switch (obj) {
        case "lstCompanySearch":
          this.getWareHouse([
            "",
            this.user.PK,
            "IN_WH",
            "",
            this.model_Left.v_Company
          ]);
          break;       
      }
    },
    onRowClickGrd1(_event) {
      this.modelMaster.PK = _event.data.PK;
      this.modelMaster.TLG_IN_WAREHOUSE_PK = _event.data.TLG_IN_WAREHOUSE_PK;     
      this.LG_SEL_5050010_1([this.modelMaster.PK]);
      this.DSO_LG_5050010_2("select");
    },
    onRowClickGrd4(_event) {  
      this.$refs.grdAdjDetail02.instance.deselectAll();  
      this.DSO_SEL_5050010_5([_event.data.PK]);
    },
    onRowClickGrd1_new(row) {
      this.modelMaster.PK = row.data.PK;
      this.modelMaster.TLG_IN_WAREHOUSE_PK = row.data.TLG_IN_WAREHOUSE_PK;
      this.LG_LST_5050010([
        "WHLOC",
        this.modelMaster.TLG_IN_WAREHOUSE_PK,
        this.user.PK
      ]);
      this.searchMaster(row.data.PK);
      this.searchDetail(row.data.PK);
    },
    async searchMaster(p_master_pk) {
      const dso = {
        type: "grid",
        selpro: "LG_SEL_5050010_1",
        para: [p_master_pk]
      };
      let row = await this._dsoCall(dso, "select", false);
      if (row.length > 0) {
        this.modelMaster = { ...row[0] };
        //this.searchDetail(p_master_pk);
      }
    },
    async searchDetail(p_master_pk) {
      let dso = {
        type: "grid",
        selpro: "LG_SEL_5050010_2",
        para: [p_master_pk, this.modelMaster.v_item_search]
      };
      let rows = await this._dsoCall(dso, "select", false);
      if (rows.length > 0) {
        this.dataGrid2 = rows;
      } else {
        this.dataGrid2 = [];
      }
    },
    onCellDblClickGrd2(_event) {
      switch (_event.column.dataField) {
        case "WHLOC_ID":
          this.$refs.refWHLoc.dialogIsShow = true;
          this.$refs.refWHLoc.gw_WarehousePK.value = this.modelMaster.TLG_IN_WAREHOUSE_PK;
          this.$refs.refWHLoc.gw_WarehouseRefPK.value = this.modelMaster.TLG_IN_WHLOC_PK;
          this.objClick = "GrdDetail_Cell_WHLOC_ID";
          this.cellDblClickGrdDetail = _event;
          break;
        case "WHLOC_IN":
          this.$refs.refWHLoc.dialogIsShow = true;
          this.$refs.refWHLoc.gw_WarehousePK.value = this.modelMaster.TLG_IN_WHLOC_PK;
          this.$refs.refWHLoc.gw_WarehouseRefPK.value = this.modelMaster.TLG_IN_WAREHOUSE_PK;
          this.objClick = "GrdDetail_Cell_WHLOC_IN";
          this.cellDblClickGrdDetail = _event;
          break;
        case "ITEM_CODE":
          breonCellDblClickGrd2ak;
        case "ITEM_NAME":
          break;
      }
    },
    onCellDblClickGrd3(_event) {
      switch (_event.column.dataField) {
        case "WHLOC_ID":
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
    callBackLogisticCode(objData) {},
    callBackFreeItem(objData) {
      if (objData) {
        objData.forEach(item => {
          let insertRow = {};
          insertRow.ITEM_CODE = item.ITEM_CODE;
          insertRow.ITEM_NAME = item.ITEM_NAME;
          insertRow.UOM = item.UOM;
          insertRow.STOCK_QTY = "0";
          insertRow.TLG_SA_STOCK_EVAL_M_PK = this.modelMaster.PK;
          insertRow.TLG_IT_ITEM_PK = item.TLG_IT_ITEM_PK;
          insertRow._rowstatus = "i";
          insertRow.RowID = this.generateRowID();
          this.dataGrid2.unshift(insertRow);
        });
      }
    },
  
    initNewRow(e) {
      e.data._rowstatus = "i";
    },
    initNewRow3(e) {
      e.data._rowstatus = "i";
    },

    rowInserted(e) {
      this.dataGrid2.unshift(e.data);
      this.dataGrid2.pop();
    },
    rowInserted3(e) {
      this.dataGrid3.unshift(e.data);
      this.dataGrid3.pop();
    },

    checkUpdated(e) {
      if (!e.cancel) {
        if (e.data._rowstatus !== "i") {
          e.data._rowstatus = "u";
        }
        if (this.hasValue(e.data.CHECK_QTY)) {
          e.data.ADJUST_QTY = e.data.CHECK_QTY - e.data.STOCK_QTY;
        } else {
          alert(1);
        }
      }
    },
    checkUpdated3(e) {
      if (!e.cancel) {
        if (e.data._rowstatus !== "i") {
          e.data._rowstatus = "u";
        }
        if (this.hasValue(e.data.CHECK_QTY)) {
          e.data.ADJUST_QTY = e.data.CHECK_QTY - e.data.STOCK_QTY;
        } else {
          alert(1);
        }
      }
    },

    getCompany(paramsData) {      
      //this.isProcessing = true     
      this.$axios.$post("dso/callproc", { proc: "sys_sel_list_company", para: paramsData })
        .then((res) => {
          if(res.data && res.data.length) {
            this.dataList.lstCompany = res.data;
            if (this.dataList.lstCompany.length > 0) {
            this.model_Left.v_Company = this.dataList.lstCompany[0]["PK"];
            this.onChangeField("lstCompanySearch");
          }
          } else {
            this.dataList.lstCompany = []
          }                        
        })
        .catch((e) => {
          this.showNotification('danger', this.$t('error_occurs'), e.message)
        })
        .then(() => {
        //  this.isProcessing = false
        })             
    },
    getWareHouse(paramsData) {      
      //this.isProcessing = true     
      this.$axios.$post("dso/callproc", { proc: "LG_SEL_COMPANY_WH_V3", para: paramsData })
        .then((res) => {
          if(res.data && res.data.length) {
            this.dataList.lstWarehouse = res.data;
            this.dataList.lstWarehouseSearch = [...res.data];   
            this.dataList.lstWarehouseSearch.unshift({ PK: "", TEXT: "" });         
            if (this.dataList.lstWarehouse.length > 0) {
              this.modelMaster.TLG_IN_WAREHOUSE_PK = this.dataList.lstWarehouse[0]["PK"];                       
            }            
          } else {
            this.dataList.lstWarehouse = [];
            this.dataList.lstWarehouseSearch = [];
          }                        
        })
        .catch((e) => {
          this.showNotification('danger', this.$t('error_occurs'), e.message)
        })
        .then(() => {
        //  this.isProcessing = false
        })   
        this.resetInputData();          
    },
    /*NOTE: */
    async DSO_LG_5050010_2(action = "update") {
      //const dataIsModified = this.dataGrid2.some(x => x._rowstatus !== "")
      this.$refs.grdDetail.instance.saveEditData();
      const dso = {
        type: "grid",
        selpro: "LG_SEL_5050010_2",
        updpro: "LG_UPD_5050010_2",
        para: [this.modelMaster.PK, this.modelMaster.v_item_search],
        elname: [
          "_rowstatus",
          "TLG_SA_STOCK_EVAL_M_PK",
          "PK",
          "TLG_IT_ITEM_PK",
          "ITEM_CODE",
          "ITEM_NAME",
          "UOM",
          "BEGIN_QTY",
          "IN_QTY",
          "OUT_QTY",
          "STOCK_QTY",
          "CHECK_QTY",
          "ADJUST_QTY",
          "DESCRIPTION"
        ],
        data: this.dataGrid2
      };
      this.dataGrid2 = await this._dsoCall(dso, action, true);
      this.$refs.grdDetail.instance.clearSelection();
      this.calTotalQty();
      if (action == "update") {
        this.LG_SEL_5050010_1([this.modelMaster.PK]);
      }
    },
    /*NOTE: */
    async LG_SEL_5050010_1(_param) {
      const dso = {
        type: "grid",
        selpro: "LG_SEL_5050010_1",
        para: _param
      };
      this.modelMaster = (await this._dsoCall(dso, "select", false))[0];     
    },
    onEndEditGrid(e) {    
    },
    onEndEditGrid3(e) {},
    onCellPrepared(e) {
      if (e.rowType == "data" && e.column.dataField == "CHECK_QTY") {
        let colorEnableEdit =
          this.modelMaster.STATUS == "APPROVED" ? "" : "#E6EE9C";
        //this.$refs.grdDetail.instance.getCellElement(e.rowIndex,"EX_QTY").style.backgroundColor = colorEnableEdit;
        e.cellElement.style.backgroundColor = colorEnableEdit;
      }
    },
  
    onRowPrepared(e) {
      if (e.rowType == "data") {
      }
    },
    /*NOTE: */
    LG_UPD_5050010_1(_param) {
      this.isProcessing = true;
      for (let i = 0; i < _param.length; i++) {
        if (!this._hasValue(_param[i])) {
          _param[i] = "";
        }
      }
      this.$axios
        .$post("dso/callproc", {
          proc: "LG_UPD_5050010_1",
          para: _param
        })
        .then(res => {
          if (res.success) {
            if (res.data.length) {
              this.modelMaster.ACTION = "";
              switch (_param[0]) {
                case "INSERT":
                  this.modelMaster.PK = res.data[0].PK;
                  this.modelMaster.STATUS = res.data[0].STATUS;
                  for (let i = 0; i < this.dataGrid2.length; i++) {
                    this.dataGrid2[
                      i
                    ].TLG_SA_STOCK_EVAL_M_PK = this.modelMaster.PK;
                  }
                  this.DSO_LG_5050010_2();
                  break;
                case "UPDATE":
                  this.modelMaster.PK = res.data[0].PK;
                  this.modelMaster.STATUS = res.data[0].STATUS;
                  this.DSO_LG_5050010_2();
                  break;
                case "DELETE":
                  this.resetInputData();
                  break;
              }
              this.showNotification("success", this.$t('notifi_information'), "Success!");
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
    /*NOTE: */
    async DSO_GRD_5050010(_param) {
      const dso = {
        type: "grid",
        selpro: "LG_SEL_5050010",
        para: _param
      };
      this.dataGrid1 = await this._dsoCall(dso, "select", false);
    },
    
    /*NOTE: */
    async DSO_SEL_5050010_4(_param) {
      const dso = {
        type: "grid",
        selpro: "LG_SEL_5050010_4",
        para: _param
      };
      this.dataGrid4 = await this._dsoCall(dso, "select", false);
    },
    /*NOTE: */
    async DSO_SEL_5050010_5(_param) {
      const dso = {
        type: "grid",
        selpro: "LG_SEL_5050010_5",
        para: _param
      };
      this.dataGrid5 = await this._dsoCall(dso, "select", false);
    },
    /*NOTE: */
    LG_PRO_5050010(_param) {
      this.isProcessing = true;
      for (let i = 0; i < _param.length; i++) {
        if (!this._hasValue(_param[i])) {
          _param[i] = "";
        }
      }
      this.$axios
        .$post("dso/callproc", {
          proc: "LG_PRO_5050010",
          para: _param
        })
        .then(res => {
          if (res.success) {
            if (res.data.length) {
              let msg = res.data[0].RTN_MSG;
              this.showNotification("Finished!", this.$t('notifi_information'), msg);
              this.DSO_LG_5050010_2([this.modelMaster.PK]);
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
    /*NOTE: */
    LG_PRO_5050010_3(_param) {
      this.isProcessing = true;
      for (let i = 0; i < _param.length; i++) {
        if (!this._hasValue(_param[i])) {
          _param[i] = "";
        }
      }
      this.$axios
        .$post("dso/callproc", {
          proc: "LG_PRO_5050010_3",
          para: _param
        })
        .then(res => {
          if (res.success) {
            if (res.data.length) {
              let msg = res.data[0].RTN_MSG;
              this.showNotification("success", this.$t('notifi_information'), msg);
              this.LG_SEL_5050010_1([this.modelMaster.PK]);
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
    LG_PRO_5050010_DEL(_param) {
      this.isProcessing = true;
      for (let i = 0; i < _param.length; i++) {
        if (!this._hasValue(_param[i])) {
          _param[i] = "";
        }
      }
      this.$axios
        .$post("dso/callproc", {
          proc: "LG_PRO_5050010_DEL",
          para: _param
        })
        .then(res => {
          if (res.success) {
            if (res.data.length) {
              let msg = res.data[0].RTN_MSG;
              this.onClickButton("btnSearDetail");
              //this.showNotification("success", this.$t('notifi_information'), msg);
              //this.LG_SEL_5050010_2([this.modelMaster.PK]);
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
    async LG_LST_5050010(_param) {
      const dso = {
        type: "list",
        selpro: "LG_LST_5050010",
        para: _param
      };
      switch (_param[0]) {
        case "COMPANY":
          this.dataList.lstCompany = await this._dsoCall(dso, "select", false);
          //this.dataList.lstCompany.unshift({ CODEKEY: "", CODEDESC: "All" });
          if (this.dataList.lstCompany.length > 0) {
            this.model_Left.v_Company = this.dataList.lstCompany[0]["CODEKEY"];
          }
          this.onChangeField("lstCompanySearch");
          break;
        case "LISTREPORT":
          this.dataList.lstReport = await this._dsoCall(
            dso,
            "select",
            false
          );
          //this.dataList.lstReport.unshift({ CODEKEY: "", CODEDESC: "All" });
           if (this.dataList.lstReport.length > 0) {
            this.modelMaster.LIST_REPORT = this.dataList.lstReport[0]["CODEKEY"];
          }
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
