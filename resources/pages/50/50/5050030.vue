<template>
  <v-container fluid class="px-0 pt-0" v-resize="onResize">
    <v-row no-gutters>
      <v-col cols="3" class="pa-0">
        <v-card class="pa-2 py-0">
          <v-row>
            <v-col md="4">
              <v-menu
                ref="menuFromDt"
                :close-on-content-click="true"
                :return-value.sync="model_Left.v_FromDt"
                transition="scale-transition"
                offset-y
                max-width="290px"
                min-width="290px"
              >
                <template v-slot:activator="{ on, attrs }">
                  <v-text-field
                    v-model="model_Left.v_FromDt"
                    :label="$t('from_date')"
                    readonly
                    hide-details
                    dense
                    v-bind="attrs"
                    v-on="on"
                  ></v-text-field>
                </template>
                <v-date-picker
                  v-model="model_Left.v_FromDt"
                  type="date"
                  no-title
                  scrollable
                  @input="$refs.menuFromDt.save(model_Left.v_FromDt)"
                ></v-date-picker>
              </v-menu>
            </v-col>
            <v-col md="1">~</v-col>
            <v-col md="4">
              <v-menu
                ref="menuToDt"
                :close-on-content-click="true"
                :return-value.sync="model_Left.v_ToDt"
                transition="scale-transition"
                offset-y
                max-width="290px"
                min-width="290px"
              >
                <template v-slot:activator="{ on, attrs }">
                  <v-text-field
                    v-model="model_Left.v_ToDt"
                    :label="$t('to_date')"
                    readonly
                    hide-details
                    dense
                    v-bind="attrs"
                    v-on="on"
                  ></v-text-field>
                </template>
                <v-date-picker
                  v-model="model_Left.v_ToDt"
                  type="date"
                  no-title
                  scrollable
                  @input="$refs.menuToDt.save(model_Left.v_FromDt)"
                ></v-date-picker>
              </v-menu>
            </v-col>
            <v-col md="3">
              <v-btn
                icon
                tile
                dark
                :color="currentTheme"
                @click="onClickButton('btnSearch')"
              >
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
                item-value="CODEKEY"
                item-text="CODEDESC"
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
                :items="dataList.lstWarehouse"
                item-value="CODEKEY"
                item-text="CODEDESC"
                @change="onChangeField('lstWHSearch')"
                dense
                hide-details
              />
            </v-col>
          </v-row>
          <v-row>
            <v-col md="12" class="pt-0">
              <v-select
                v-model="model_Left.v_WHLOCSearch"
                :label="$t('location')"
                :items="dataList.lstWHLOCSearch"
                item-value="CODEKEY"
                item-text="CODEDESC"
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
            <v-col md="12" class="pt-0">
              <v-radio-group v-model="model_Left.v_adjradio" row class="mt-0"  dense hide-details>
                <v-radio :label="$t('adjradio_3')" value="3"></v-radio>
                <v-radio :label="$t('adjradio_1')" value="1"></v-radio>
                <v-radio :label="$t('adjradio_2')" value="2"></v-radio>
              </v-radio-group>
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
                :height="limitHeightGrd1"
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
                  width="120"
                  css-class="cell-align-left"
                />
                <DxColumn
                  data-field="STOCK_DATE"
                  :caption="$t('grd1_date')"
                  data-type="date"
                  format="yyyy-MM-dd"
                  :allow-editing="false"
                  width="120"
                  css-class="cell-align-center"
                />
                <DxColumn
                  data-field="WHLOC"
                  :caption="$t('grd1_whloc')"
                  data-type="string"
                  :allow-editing="false"
                  width="120"
                  css-class="cell-align-left"
                />
                <DxColumn
                  data-field="COMPANY"
                  :caption="$t('grd1_company')"
                  data-type="string"
                  :allow-editing="false"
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
        <v-card class="pa-2 py-0">
          <v-row align="center" justify="space-between">
            <v-col md="4">
              <v-text-field
                :label="$t('slip_no')"
                v-model="model_Right.SLIP_NO"
                :disabled="true"
                background-color="#CFD8DC"
                clearable
                dense
                hide-details
              />
            </v-col>
            <v-col md="2">
              <v-menu
                ref="menuSlipDt"
                :close-on-content-click="true"
                :return-value.sync="model_Right.STOCK_DATE"               
                background-color="#CFD8DC"
                transition="scale-transition"
                offset-y
                max-width="290px"
                min-width="290px"
              >
                <template v-slot:activator="{ on, attrs }">
                  <v-text-field
                    v-model="model_Right.STOCK_DATE"
                    :label="$t('slip_date')"
                    readonly
                    hide-details
                    dense
                    v-bind="attrs"
                    v-on="on"
                  ></v-text-field>
                </template>
                <v-date-picker
                  v-model="model_Right.STOCK_DATE"
                  type="date"
                  no-title
                  scrollable
                  @input="$refs.menuSlipDt.save(model_Right.STOCK_DATE)"
                ></v-date-picker>
              </v-menu>
            </v-col>
            <v-col class="px-0" md="1" align="center">
              <b style="color:red; ">{{$t(model_Right.STATUS)}}</b>
            </v-col>
            <v-col md="5" style="text-align:right">
              <v-tooltip bottom>
                <template v-slot:activator="{ on }">
                  <v-btn
                    icon
                    tile
                    v-show="gw_btnSave.visibled"
                    :color="currentTheme"
                    :disabled="isProcessing"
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
                    :disabled="gw_btnSave.disabled"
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
                    v-show="gw_btnSubmit.visibled"
                    :color="currentTheme"
                    :disabled="gw_btnSubmit.disabled"
                    @click="onClickButton('btnSubmit')"
                    v-on="on"
                  >
                    <v-icon>mdi-check-circle</v-icon>
                  </v-btn>
                </template>
                <span>{{ $t("confirm", "common") }}</span>
              </v-tooltip>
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
            <v-col md="6" class="pt-0">
              <v-select
                v-model="model_Right.TLG_IN_WAREHOUSE_PK"
                :label="$t('warehouse')"
                item-value="CODEKEY"
                item-text="CODEDESC"
                :items="dataList.lstWarehouse"
                @change="onChangeField('lstWareHouse')"
                dense
                hide-details
              />
            </v-col>
            <v-col md="6" class="pt-0">
              <v-text-field
                v-model="model_Right.CHARGER_NM"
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
            <v-col md="6" class="pt-0">
              <v-select
                v-model="model_Right.TLG_IN_WHLOC_PK"
                :label="$t('location')"
                item-value="CODEKEY"
                item-text="CODEDESC"
                :items="dataList.lstWHLOC"
                dense
                hide-details
              />
            </v-col>
            <v-col md="3" class="pt-0">
              <v-select
                v-model="model_Right.CCY"
                :label="$t('ccy_ex_rate')"
                item-value="CODEKEY"
                item-text="CODEDESC"
                :items="dataList.lstCCY"
                dense
                cache-items
                hide-details
              />
            </v-col>
            <v-col md="3" class="pt-0">
              <v-text-field
                :label="$t('ex_rate')"
                v-model="model_Right.EX_RATE"
                type="number"
                clearable
                dense
                hide-details
              />
            </v-col>
          </v-row>
          <v-row align="center" justify="space-between" class="pa-0">
            <v-col md="3" class="py-0">
              <v-select
                v-model="model_Right.LOAD_TYPE"
                :label="$t('slip_type')"
                item-value="CODEKEY"
                item-text="CODEDESC"
                :items="dataList.lstSlipType"
                dense
                cache-items
                hide-details
              />
            </v-col>
            <v-col md="3" class="py-0">
              <v-text-field
                v-model="model_Right.EVA_SLIP_NO"
                :label="$t('ref_no')"
                clearable
                dense
                hide-details
              />
            </v-col>
            <v-col md="6" class="py-0">
              <v-text-field
                v-model="model_Right.DESCRIPTION"
                :label="$t('description')"
                clearable
                dense
                hide-details
              />
            </v-col>
          </v-row>
          <v-row align="center" justify="space-between" class="pt-0">
            <v-col md="1" class="py-0">
              <v-btn
                class="ma-1"
                v-show="gw_btnShowAllCol.visibled"
                :disabled="gw_btnShowAllCol.disabled"
                icon
                tile
                color="success"
                @click="onClickButton('btnShowAllCol')"
              >
                <v-icon>{{ gw_btnShowAllCol.value == false ? 'mdi-checkbox-multiple-blank-outline' : 'mdi-checkbox-multiple-marked-outline' }}</v-icon>
              </v-btn>
            </v-col>
            <v-col md="3" class="py-0">
              <v-text-field
                :label="$t('slip_no_search')"
                v-model="model_Right.v_item_search"
                clearable
                dense
                hide-details
              />
            </v-col>
            <v-col md="2">                                                               
              <v-btn
                icon
                tile
                dark
                :color="currentTheme"                 
                @click="onClickButton('btnSearDetail')"
              >
                <v-icon>mdi-magnify</v-icon>
              </v-btn> 
            </v-col>

            <v-col md="6" class="py-0" align="right">
              <v-btn
                ripple
                text
                x-small
                v-show="gw_btnLoadStock.visibled"
                @click="onClickButton('btnLoadStock')"
                :color="currentTheme"
                :disabled="isProcessing"               
              >{{this.$t('btn_loadstock')}}
              </v-btn>              
              <v-btn
                ripple
                text
                x-small
                v-show="gw_btnLoadStock.visibled"
                @click="onClickButton('btnProcCalcAdjQty')"
                :color="currentTheme"
                :disabled="isProcessing"               
              >{{this.$t('btn_process01')}}
              </v-btn> 
              <v-tooltip bottom>
                <template v-slot:activator="{ on }">
                  <v-btn
                    icon
                    tile
                     v-show="gw_btnStock.visibled"
                    :disabled="gw_btnStock.disabled"
                    :color="currentTheme"
                    @click="onClickButton('btnStock')"
                    v-on="on"
                  >
                    <v-icon>mdi-plus-box</v-icon>
                  </v-btn>
                </template>
                <span>{{$t('btn_stock')}}</span>
              </v-tooltip>
              <v-tooltip bottom>
                <template v-slot:activator="{ on }">
                  <v-btn
                    icon
                    tile
                     v-show="gw_btnFreeItem.visibled"
                    :disabled="gw_btnFreeItem.disabled"
                    :color="currentTheme"
                    @click="onClickButton('btnFreeItem')"
                    v-on="on"
                  >
                    <v-icon>mdi-plus-box</v-icon>
                  </v-btn>
                </template>
                <span>{{$t('btn_freeitem')}}</span>
              </v-tooltip>              
              <v-tooltip bottom>
                <template v-slot:activator="{ on }">
                  <v-btn
                    icon
                    tile
                    v-show="gw_btnDeleteDetail.visibled"
                    :color="currentTheme"
                    :disabled="isProcessing"
                    @click="onClickButton('btnDeleteDetail')"
                    v-on="on"
                  >
                    <v-icon>mdi-delete</v-icon>
                  </v-btn>
                </template>
                <span> {{$t('btn_del')}}</span>
              </v-tooltip>
              <v-tooltip bottom>
                <template v-slot:activator="{ on }">
                  <v-btn
                    icon
                    tile
                    v-show="gw_btnSaveDetail.visibled"
                    color="success"
                    :disabled="gw_btnSave.disabled"
                    @click="onClickButton('btnSaveDetail')"
                    v-on="on"
                  >
                    <v-icon>mdi-content-save</v-icon>                    
                  </v-btn>
                </template>
                <span> {{$t('btn_save')}}</span>
              </v-tooltip>              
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
                :height="limitHeightGrd2"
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
                <DxColumn
                  data-field="SEQ"
                  :caption="$t('grd2_seq')"
                  data-type="string"
                  :allow-editing="true"
                  width="60"
                  css-class="cell-align-center"
                />
                <DxColumn
                  data-field="REF_NO"
                  :caption="$t('grd2_ref_no')"
                  data-type="string"
                  :allow-editing="true"
                  width="120"
                  css-class="cell-align-left"
                />
                <DxColumn data-field="TLG_IT_ITEM_PK" :allow-editing="false" :visible="false" />
                <DxColumn
                  data-field="ITEM_CODE"
                  :caption="$t('grd2_item_code')"
                  data-type="string"
                  :allow-editing="false"
                  width="120"
                  css-class="cell-align-left"
                />
                <DxColumn
                  data-field="ITEM_NAME"
                  :caption="$t('grd2_item_name')"
                  data-type="string"
                  :allow-editing="false"
                  width="120"
                  css-class="cell-align-left"
                />
                <DxColumn
                  data-field="ITEM_BC"
                  :caption="$t('grd2_item_bc')"
                  data-type="number"
                  format="###,###,###"
                  :allow-editing="false"
                  width="120"
                  css-class="cell-align-center"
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
                  data-field="PO_NO"
                  :caption="$t('grd2_po_no')"
                  data-type="string"
                  :allow-editing="false"
                  width="120"
                  css-class="cell-align-left"
                />
                <DxColumn
                  data-field="LOT_NO"
                  :caption="$t('grd2_lot_no')"
                  data-type="string"
                  :allow-editing="false"
                  width="120"
                  css-class="cell-align-left"
                />
                <DxColumn
                  data-field="GRADE"
                  :caption="$t('grd2_grade')"
                  data-type="string"
                  :allow-editing="false"
                  width="120"
                  css-class="cell-align-left"
                />
                <DxColumn data-field="TLG_IN_WHLOC_PK" :allow-editing="false" :visible="false" />
                <DxColumn
                  data-field="WHLOC_ID"
                  :caption="$t('grd2_whloc_id')"
                  data-type="string"
                  :allow-editing="false"
                  width="120"
                  css-class="cell-align-left"
                />
                <DxColumn
                  data-field="BEGIN_QTY"
                  :caption="$t('grd2_begin_qty')"
                  :visible="visibleDetail.BEGIN_QTY"
                  data-type="number"
                  format="###,###,###"
                  :allow-editing="true"
                  width="120"
                  css-class="cell-align-right"
                />
                <DxColumn
                  data-field="BEGIN_AMOUNT"
                  :caption="$t('grd2_begin_amount')"
                  :visible="visibleDetail.BEGIN_AMOUNT"
                  data-type="number"
                  format="###,###,###.##"
                  :allow-editing="false"
                  width="120"
                  css-class="cell-align-right"
                />
                <DxColumn
                  data-field="IN_QTY"
                  :caption="$t('grd2_in_qty')"
                  :visible="visibleDetail.IN_QTY"
                  data-type="number"
                  format="###,###,###"
                  :allow-editing="true"
                  width="120"
                  css-class="cell-align-right"
                />
                <DxColumn
                  data-field="IN_AMOUNT"
                  :caption="$t('grd2_in_amount')"
                  :visible="visibleDetail.IN_AMOUNT"
                  data-type="number"
                  format="###,###,###.##"
                  :allow-editing="false"
                  width="120"
                  css-class="cell-align-right"
                />
                <DxColumn
                  data-field="OUT_QTY"
                  :caption="$t('grd2_out_qty')"
                  :visible="visibleDetail.OUT_QTY"
                  data-type="number"
                  format="###,###,###"
                  :allow-editing="true"
                  width="120"
                  css-class="cell-align-right"
                />
                <DxColumn
                  data-field="OUT_AMOUNT"
                  :caption="$t('grd2_out_amount')"
                  :visible="visibleDetail.OUT_AMOUNT"
                  data-type="number"
                  format="###,###,###.##"
                  :allow-editing="false"
                  width="120"
                  css-class="cell-align-right"
                />
                <DxColumn
                  data-field="STOCK_QTY"
                  :caption="$t('grd2_stock_qty')"
                  data-type="number"
                  format="###,###,###"
                  :allow-editing="false"
                  width="120"
                  css-class="cell-align-right"
                />
                <DxColumn
                  data-field="STOCK_AMOUNT"
                  :caption="$t('grd2_stock_amount')"
                  :visible="visibleDetail.STOCK_AMOUNT"
                  data-type="number"
                  format="###,###,###.##"
                  :allow-editing="false"
                  width="120"
                  css-class="cell-align-right"
                />
                <DxColumn
                  data-field="CHECK_QTY"
                  :caption="$t('grd2_check_qty')"
                  data-type="number"
                  format="###,###,###"
                  :allow-editing="true"
                  width="120"
                  css-class="cell-align-right"
                />
                <DxColumn
                  data-field="CHECK_AMOUNT"
                  :caption="$t('grd2_check_amount')"
                  :visible="visibleDetail.CHECK_AMOUNT"
                  data-type="number"
                  format="###,###,###.##"
                  :allow-editing="false"
                  width="120"
                  css-class="cell-align-right"
                />
                <DxColumn
                  data-field="ADJUST_QTY"
                  :caption="$t('grd2_adjust_qty')"
                  data-type="number"
                  format="###,###,###"
                  :allow-editing="true"
                  width="120"
                  css-class="cell-align-right"
                />
                <DxColumn
                  data-field="ADJUST_AMOUNT"
                  :caption="$t('grd2_adjust_amount')"
                  :visible="visibleDetail.ADJUST_AMOUNT"
                  data-type="number"
                  format="###,###,###.##"
                  :allow-editing="false"
                  width="120"
                  css-class="cell-align-right"
                />
                <DxColumn
                  data-field="EVA_QTY"
                  :caption="$t('grd2_eva_qty')"
                  data-type="number"
                  format="###,###,###"
                  :allow-editing="false"
                  width="120"
                  css-class="cell-align-right"
                />
                <DxColumn
                  data-field="DESCRIPTION"
                  :caption="$t('grd2_description')"
                  data-type="string"
                  :allow-editing="true"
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
    <current-stock-dialog ref="refCurrentStockDialog" @callBackData="callBackCurrentStock"></current-stock-dialog>
    <free-item-dialog ref="refFreeItemDialog" @callBackData="callBackFreeItem"></free-item-dialog>
    <cost-center-dialog
      ref="refPLCenter"
      :companyPK="user.TCO_COMPANY_PK"
      @returnData="callBackPLCenter"
    ></cost-center-dialog>
    <logistic-code-dialog ref="refLogisticCode" @callBackData="callBackLogisticCode"></logistic-code-dialog>
    <warehouse-location-dialog ref="refWHLoc" @callBackData="callBackLocation"></warehouse-location-dialog>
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
import CurrentStockDialog from "@/components/dialog/CurrentStockDialog";
import CostCenterDialog from "@/components/dialog/CostCenterDialog";
import LogisticCodeDialog from "@/components/dialog/LogisticCodeDialog";
import WarehouseLocationDialog from "@/components/dialog/WarehouseLocationDialog";
import FreeItemDialog from "@/components/dialog/FreeItemDialog";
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
    CurrentStockDialog,
    FreeItemDialog,
    CostCenterDialog,
    LogisticCodeDialog,
    WarehouseLocationDialog
  },
  data: () => ({
    dataList: {
      lstCompany: [],
      lstWarehouse: [],
      lstWHLOCSearch: [],
      lstWHLOC: [],
      lstSlipType: [],
      lstCCY: []
    },

    model_Left: {
      v_FromDt: "",
      v_ToDt: "",
      v_Company: "",
      v_WHSearch: "",
      v_WHLOCSearch: "",
      v_slip_no: "",
      v_user_yn: true,
      v_adjradio: "3"
    },

    model_Right: {
      ACTION: "",
      PK: "",
      SLIP_NO: "",
      STOCK_DATE: "",
      REF_NO: "",
      CHARGER_NM: "",
      TLG_IN_WAREHOUSE_PK: "0",
      TLG_IN_WHLOC_PK: "0",
      LOAD_TYPE: "1",
      CCY: "",
      EX_RATE: 0,
      STATUS: "",
      CHARGER_PK: "",
      DESCRIPTION: "",
      TCO_COMPANY_PK: ""
    },

    dataGrid1: [],

    dataGrid2: [],

    visibleDetail: {
      BEGIN_QTY: false,
      BEGIN_AMOUNT: false,
      IN_QTY: false,
      IN_AMOUNT: false,
      OUT_QTY: false,
      OUT_AMOUNT: false,
      STOCK_AMOUNT: false,
      CHECK_AMOUNT: false,
      ADJUST_AMOUNT: false
    },

    objClick: "",

    gw_btnSubmit: { disabled: false, visibled: false },
    gw_btnSave: { disabled: false, visibled: true },
    gw_btnDelete: { disabled: false, visibled: false },
    gw_btnDeleteDetail: { disabled: false, visibled: true },
    gw_btnSaveDetail: { disabled: false, visibled: true },
    gw_btnLoadStock: { disabled: false, visibled: true },
    gw_btnStock: { disabled: false, visibled: true },
    gw_btnFreeItem: { disabled: false, visibled: true },
    // gw_btnProcCalcAdjQty: { disabled: false, visibled: true },
    gw_btnShowAllCol: { disabled: false, visibled: true, value: false },

    cellDblClickGrdDetail: {}
  }),
  created() {
    /*TODO: */
  },
  watch: {},
  mounted() {
    /*TODO: */
    let today = new Date();
    this.model_Left.v_FromDt = this._formatYYYYMM(today, "-") + "-01";
    this.model_Left.v_ToDt = this._CurrentDate("-");
    this.model_Right.CHARGER_PK = this.user.THR_ABEMP_PK;
    this.model_Right.CHARGER_NM = this.user.USER_NAME;
    this.model_Right.STOCK_DATE = this._CurrentDate("-");
    this.model_Right.INPUT_DT = this._CurrentDate("-");
    this.model_Right.INPUT_HOUR =
      (today.getHours() < 10 ? "0" + today.getHours() : today.getHours()) +
      ":" +
      (today.getMinutes() < 10 ? "0" + today.getMinutes() : today.getMinutes());

    this.LG_LST_5050030(["COMPANY", "", this.user.PK]);
    this.LG_LST_5050030(["CCY", this.model_Left.v_Company, this.user.PK]);
    this.LG_LST_5050030(["LOAD_TYPE", this.model_Left.v_Company, this.user.PK]);
  },
  computed: {
    user() {
      return this.$store.getters["auth/user"];
    },
    limitHeightGrd1() {
      return this.windowHeight - 400;
    },
    limitHeightGrd2() {
      return this.windowHeight - 350;
    },
    leftHeader() {
      const head1 = [
        {
          dataField: "PK",
          caption: this.$t("seq", "acnt")
        },
        {
          dataField: "VOUCHER_NO",
          caption: this.$t("voucher_no", "acnt")
        },
        {
          dataField: "TR_DATE",
          caption: this.$t("tr_date", "acnt")
        },
        {
          dataField: "TR_TYPE",
          caption: this.$t("tr_type", "acnt")
        },
        {
          dataField: "TR_TPNM",
          caption: this.$t("tr_tpnm", "acnt")
        },
        {
          dataField: "BK_TOTAL_AMT",
          caption: this.$t("bk_total_amt", "acnt")
        },
        {
          dataField: "DESCRIPTION",
          caption: this.$t("description", "common")
        },
        {
          dataField: "TR_STATUS",
          caption: this.$t("status", "acnt")
        },
        {
          dataField: "CRT_BY",
          caption: this.$t("crt_by", "common")
        },
        {
          dataField: "CANCEL_CAUSE",
          caption: this.$t("cancel_cause", "common")
        }
      ];
      return head1;
    },
  },
  methods: {
    resetInputData() {
      this.model_Right = {
        ACTION: "",
        PK: "",
        SLIP_NO: "",
        STOCK_DATE: "",
        EVA_SLIP_NO: "",
        CHARGER_NM: this.user.USER_NAME,
        DESCRIPTION: "",
        LOAD_TYPE: "1",
        CCY: "",
        EX_RATE: 1,
        STATUS: "",
        CHARGER_PK: this.user.THR_ABEMP_PK
      };

      let today = new Date();

      this.model_Right.STOCK_DATE = this._CurrentDate("-");
      this.model_Right.LOAD_TYPE =
        this.dataList.lstSlipType.length > 0
          ? this.dataList.lstSlipType[0].CODEKEY
          : "";
      this.model_Right.CCY =
        this.dataList.lstCCY.length > 0 ? this.dataList.lstCCY[0].CODEKEY : "";

      this.dataGrid2 = [];

      this.gw_btnSubmit.visibled = false;
      this.gw_btnSave.visibled = true;
      this.gw_btnDelete.visibled = false;
    },
    onClickButton(obj) {
      switch (obj) {
        case "btnSearch":
          this.$refs.grdSearch.instance.deselectAll();
          this.DSO_GRD_5050030([
            this.model_Left.v_FromDt.replace(/-/g, ""),
            this.model_Left.v_ToDt.replace(/-/g, ""),
            this.model_Left.v_WHSearch,
            this.model_Left.v_slip_no,
            this.user.THR_ABEMP_PK,
            this.model_Left.v_user_yn ? "Y" : "N",
            this.model_Left.v_adjradio,
            this.model_Left.v_WHLOCSearch,
            this.model_Left.v_Company,
            this.user.PK
          ]);
          break;
        case "btnAddNew":
          this.resetInputData();
          this.model_Right.ACTION = "INSERT";
          break;
        case "btnSave":
          this.objClick = "btnSave";
          this.$refs.confirmDialog.showConfirm(this.$t('do_you_want_save'));
          break;
        case "btnDelete":
          this.objClick = "btnDelete";
          this.$refs.confirmDialog.showConfirm(this.$t('do_you_want_delete'),"warning");
          break;
        case "btnSubmit":
          this.objClick = "btnSubmit";
          this.$refs.confirmDialog.showConfirm(this.$t("do_you_want_submit"),"warning");
          break;
        case "btnPrint":
          this.objClick = "btnPrint";
          break;
        case "btnDeleteDetail":
          this.objClick = "btnDeleteDetail";
          this.$refs.confirmDialog.showConfirm(this.$t('do_you_want_delete'),"warning");
          break;
        case "btnLoadStock":
          this.objClick = "btnLoadStock";
          this.$refs.confirmDialog.showConfirm(
            this.$t('do_you_want_load_stock')
          );

          break;
        case "btnProcCalcAdjQty":
           for (let i = 0; i < this.dataGrid2.length; i++)
              {
                var dStockQty  = Number(this.dataGrid2[i].STOCK_QTY) ;
                var dCheckQty  = Number(this.dataGrid2[i].CHECK_QTY) ;
            
                var dAdjust = Number(dCheckQty) - Number(dStockQty);

                this.dataGrid2[i].ADJUST_QTY = dAdjust; 				
              }
          break;    
        case "btnFreeItem":
          this.$refs.refFreeItemDialog.dialogIsShow = true;
          this.$refs.refFreeItemDialog.dataGrid1 = [];
          this.$refs.refFreeItemDialog.dataGrid2 = [];
          break;
        case "btnStock":
          if (this.model_Right.TLG_IN_WAREHOUSE_PK != "") {
            this.$refs.refCurrentStockDialog.dialogIsShow = true;
            this.$refs.refCurrentStockDialog.gw_Wh.value = this.model_Right.TLG_IN_WAREHOUSE_PK;
            this.$refs.refCurrentStockDialog.gw_Wh.disabled = true;
            this.$refs.refCurrentStockDialog.gw_StockDate.disabled = true;
            this.$refs.refCurrentStockDialog.dataGrid1 = [];
            this.$refs.refCurrentStockDialog.dataGrid2 = [];
          } else {
            this.$refs.alertDialog.showAlert(
              "error",
              "Error Occurs",
              "Please Select warehouse out first!"
            );
          }

          /*this.dataGrid2.unshift({
            _rowstatus: 'i', PK: "", SEQ: (this.dataGrid2.length+1)
          })*/
          break;
        case "btnSaveDetail":
          this.objClick = "btnSaveDetail";
          this.$refs.confirmDialog.showConfirm(this.$t('do_you_want_save'));
          break;
         case "btnSearDetail":
            this.DSO_LG_5050030_2("select");
            //debugger;
            //this.searchDetail(this.model_Right.PK);  
        break;    
        case "btnAgreeCF":
          if (this.objClick == "btnSave" || this.objClick == "btnDelete") {
            if (this.objClick == "btnSave") {
              if (this.model_Right.PK == "") {
                this.model_Right.ACTION = "INSERT";
              } else {
                this.model_Right.ACTION = "UPDATE";
              }
            } else {
              this.model_Right.ACTION = "DELETE";
            }
            this.LG_UPD_5050030_1([
              this.model_Right.ACTION,
              this.model_Right.PK,
              this.model_Right.SLIP_NO,
              this.model_Right.STOCK_DATE.replace(/-/g, ""),
              this.model_Right.CHARGER_PK,
              this.model_Right.CHARGER_NM,
              this.model_Right.STATUS,
              this.model_Right.TLG_IN_WAREHOUSE_PK,
              this.model_Right.CCY,
              this.model_Right.EX_RATE,
              this.model_Right.DESCRIPTION,
              this.model_Right.LOAD_TYPE,
              this.model_Left.v_adjradio,
              this.model_Right.TLG_IN_WHLOC_PK,
              this.model_Right.TCO_COMPANY_PK,
              this.model_Right.EVA_SLIP_NO
            ]);
          } else if (this.objClick == "btnLoadStock") {
            this.LG_PRO_5050030([this.model_Right.PK]);
          } else if (this.objClick == "btnSaveDetail") {
            this.DSO_LG_5050030_2();
          } else if (this.objClick == "btnSubmit") {
            this.LG_PRO_5050030_1([this.model_Right.PK]);         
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
              this.DSO_LG_5050030_2();
            }
          }
          break;
        case "btnShowAllCol":
          this.gw_btnShowAllCol.value = !this.gw_btnShowAllCol.value;

          this.visibleDetail.BEGIN_QTY = this.gw_btnShowAllCol.value;
          this.visibleDetail.IN_QTY = this.gw_btnShowAllCol.value;
          this.visibleDetail.OUT_QTY = this.gw_btnShowAllCol.value;
          /*
          this.visibleDetail.BEGIN_AMOUNT = this.gw_btnShowAllCol.value;
          this.visibleDetail.IN_AMOUNT = this.gw_btnShowAllCol.value;
          this.visibleDetail.OUT_AMOUNT = this.gw_btnShowAllCol.value;
          */
          break;
      }
    },

    onChangeField(obj) {
      switch (obj) {
        case "lstCompanySearch":
          this.LG_LST_5050030([
            "IN_WH",
            this.model_Left.v_Company,
            this.user.PK
          ]);
          break;
        case "lstWHSearch":
          this.LG_LST_5050030([
            "WHLOCSEARCH",
            this.model_Left.v_WHSearch,
            this.user.PK
          ]);
          break;
        case "lstWareHouse":
          this.LG_LST_5050030([
            "WHLOC",
            this.model_Right.TLG_IN_WAREHOUSE_PK,
            this.user.PK
          ]);
          break;
      }
    },
    onRowClickGrd1(_event) {
      this.model_Right.PK = _event.data.PK;
      this.model_Right.TLG_IN_WAREHOUSE_PK = _event.data.TLG_IN_WAREHOUSE_PK;
      this.LG_LST_5050030([
        "WHLOC",
        this.model_Right.TLG_IN_WAREHOUSE_PK,
        this.user.PK
      ]);
      this.LG_SEL_5050030_1([this.model_Right.PK]);
      this.DSO_LG_5050030_2("select");
    },
    onRowClickGrd1_new(row) {
      this.model_Right.PK = row.data.PK;
      this.model_Right.TLG_IN_WAREHOUSE_PK = row.data.TLG_IN_WAREHOUSE_PK;
      this.LG_LST_5050030([
        "WHLOC",
        this.model_Right.TLG_IN_WAREHOUSE_PK,
        this.user.PK
      ]);
      this.searchMaster(row.data.PK);
      this.searchDetail(row.data.PK);
    },
    async searchMaster(p_master_pk) {
      const dso = {
        type: "grid",
        selpro: "LG_SEL_5050030_1",
        para: [p_master_pk]
      };
      let row = await this._dsoCall(dso, "select", false);
      if (row.length > 0) {
        this.model_Right = { ...row[0] };
        //this.searchDetail(p_master_pk);
      }
    },
    async searchDetail(p_master_pk) {
      let dso = {
        type: "grid",
        selpro: "LG_SEL_5050030_2",
        para: [p_master_pk, this.model_Right.v_item_search]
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
          this.$refs.refWHLoc.gw_WarehousePK.value = this.model_Right.TLG_IN_WAREHOUSE_PK;
          this.$refs.refWHLoc.gw_WarehouseRefPK.value = this.model_Right.TLG_IN_WHLOC_PK;
          this.objClick = "GrdDetail_Cell_WHLOC_ID";
          this.cellDblClickGrdDetail = _event;
          break;
        case "WHLOC_IN":
          this.$refs.refWHLoc.dialogIsShow = true;
          this.$refs.refWHLoc.gw_WarehousePK.value = this.model_Right.TLG_IN_WHLOC_PK;
          this.$refs.refWHLoc.gw_WarehouseRefPK.value = this.model_Right.TLG_IN_WAREHOUSE_PK;
          this.objClick = "GrdDetail_Cell_WHLOC_IN";
          this.cellDblClickGrdDetail = _event;
          break;
        case "ITEM_CODE":
          break;
        case "ITEM_NAME":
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
          insertRow.SEQ = this.dataGrid2.length + 1;
          insertRow.REF_NO = "";
          insertRow.ITEM_CODE = item.ITEM_CODE;
          insertRow.ITEM_NAME = item.ITEM_NAME;
          insertRow.UOM = item.UOM;
          insertRow.ITEM_BC = "";
          insertRow.STOCK_QTY = 0;
          insertRow.LOT_NO = "";
          insertRow.PO_NO = "";
          insertRow.TLG_SA_STOCK_ADJUST_M_PK = this.model_Right.PK;
          insertRow.TLG_IT_ITEM_PK = item.TLG_IT_ITEM_PK;
          insertRow._rowstatus = "INSERT";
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
          insertRow.TLG_SA_STOCK_ADJUST_M_PK = this.model_Right.PK;
          insertRow.TLG_IN_WHLOC_PK = item.TLG_IN_WHLOC_PK;
          insertRow.TLG_IT_ITEM_PK = item.TLG_IT_ITEM_PK;
          insertRow._rowstatus = "i";
          insertRow.RowID = this.generateRowID();
          this.dataGrid2.unshift(insertRow);
        });
      }
    },
    callBackPLCenter(objData) {
      if (objData) {
        switch (this.objClick) {
          case "OUT_PL":
            this.model_Right.OUT_PL_PK = objData.PK;
            this.model_Right.OUT_PL = objData.CODE + " * " + objData.NAME;
            break;
          case "IN_PL":
            this.model_Right.IN_PL_PK = objData.PK;
            this.model_Right.IN_PL = objData.CODE + " * " + objData.NAME;
            break;
        }
      }
    },
    callBackLocation(objData) {
      if (objData) {
        switch (this.objClick) {
          case "GrdDetail_Cell_WHLOC_ID":
            this.$refs.grdDetail.instance.cellValue(
              this.cellDblClickGrdDetail.rowIndex,
              "TLG_IN_WHLOC_PK",
              objData.TLG_IN_WHLOC_PK
            );
            this.$refs.grdDetail.instance.cellValue(
              this.cellDblClickGrdDetail.rowIndex,
              "WHLOC_ID",
              objData.LOC_NAME
            );
            this.$refs.grdDetail.instance.saveEditData();
            break;
          case "GrdDetail_Cell_WHLOC_IN":
            this.$refs.grdDetail.instance.cellValue(
              this.cellDblClickGrdDetail.rowIndex,
              "TLG_IN_WHLOC_PK",
              objData.TLG_IN_WHLOC_PK
            );
            this.$refs.grdDetail.instance.cellValue(
              this.cellDblClickGrdDetail.rowIndex,
              "WHLOC_IN",
              objData.LOC_NAME
            );
            this.$refs.grdDetail.instance.saveEditData();
            break;
        }
      }
    },
    initNewRow(e) {
      e.data._rowstatus = "i";
    },

    rowInserted(e) {
      this.dataGrid2.unshift(e.data);
      this.dataGrid2.pop();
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
    /*NOTE: */
    async DSO_LG_5050030_2(action = "update") {
      //const dataIsModified = this.dataGrid2.some(x => x._rowstatus !== "")
      this.$refs.grdDetail.instance.saveEditData();
      const dso = {
        type: "grid",
        selpro: "LG_SEL_5050030_2",
        updpro: "LG_UPD_5050030_2",
        para: [this.model_Right.PK, this.model_Right.v_item_search],
        elname: [
          "_rowstatus",
          "PK",
          "TLG_SA_STOCK_ADJUST_M_PK",
          "SEQ",
          "REF_NO",
          "TLG_IT_ITEM_PK",
          "ITEM_CODE",
          "ITEM_NAME",
          "ITEM_BC",
          "UOM",
          "LOT_NO",
          "PO_NO",
          "GRADE",
          "WHLOC_ID",
          "BEGIN_QTY",
          "BEGIN_AMOUNT",
          "IN_QTY",
          "IN_AMOUNT",
          "OUT_QTY",
          "OUT_AMOUNT",
          "STOCK_QTY",
          "STOCK_AMOUNT",
          "CHECK_QTY",
          "CHECK_AMOUNT",
          "ADJUST_QTY",
          "ADJUST_AMOUNT",
          "DESCRIPTION",
          "TLG_SA_SALEORDER_M_PK",
          "TLG_IN_WHLOC_PK",
          "EVA_CHECK_QTY"
        ],
        data: this.dataGrid2
      };
      this.dataGrid2 = await this._dsoCall(dso, action, true);
      this.$refs.grdDetail.instance.clearSelection();
      if (action == "update") {
        this.LG_SEL_5050030_1([this.model_Right.PK]);
      }
    },
    /*NOTE: */
    async LG_SEL_5050030_1(_param) {
      const dso = {
        type: "grid",
        selpro: "LG_SEL_5050030_1",
        para: _param
      };
      this.model_Right = (await this._dsoCall(dso, "select", false))[0];
      if (this.model_Right.PK != "") {
        if (this.model_Right.STATUS == "APPROVED") {
          this.gw_btnSubmit.visibled = false;
          this.gw_btnSave.visibled = false;
          this.gw_btnDelete.visibled = false;
          this.gw_btnDeleteDetail.visibled = false;
          this.gw_btnSaveDetail.visibled = false;
          this.gw_btnLoadStock.visibled = false;
          this.gw_btnStock.visibled = false;
          this.gw_btnFreeItem.visibled = false;
          // this.gw_btnProcCalcAdjQty.visibled = false;
        } else {
          this.gw_btnSubmit.visibled = true;
          this.gw_btnSave.visibled = true;
          this.gw_btnDelete.visibled = true;
          this.gw_btnDeleteDetail.visibled = true;
          this.gw_btnSaveDetail.visibled = true;
          this.gw_btnLoadStock.visibled = true;
          this.gw_btnStock.visibled = true;
          this.gw_btnFreeItem.visibled = true;
          // this.gw_btnProcCalcAdjQty.visibled = true;
        }
      } else {
        this.gw_btnSubmit.visibled = false;
        this.gw_btnDelete.visibled = false;

        this.gw_btnSave.visibled = true;
        this.gw_btnDeleteDetail.visibled = true;
        this.gw_btnSaveDetail.visibled = true;
        this.gw_btnLoadStock.visibled = true;
        this.gw_btnStock.visibled = true;
        this.gw_btnFreeItem.visibled = true;
        // this.gw_btnProcCalcAdjQty.visibled=true;
      }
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
      if (e.rowType == "data" && e.column.dataField == "BEGIN_QTY") {
        debugger;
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
    LG_UPD_5050030_1(_param) {
      this.isProcessing = true;
      for (let i = 0; i < _param.length; i++) {
        if (!this._hasValue(_param[i])) {
          _param[i] = "";
        }
      }
      this.$axios
        .$post("dso/callproc", {
          proc: "LG_UPD_5050030_1",
          para: _param
        })
        .then(res => {
          if (res.success) {
            if (res.data.length) {
              this.model_Right.ACTION = "";
              switch (_param[0]) {
                case "INSERT":
                  this.model_Right.PK = res.data[0].PK;
                  this.model_Right.STATUS = res.data[0].STATUS;
                  for (let i = 0; i < this.dataGrid2.length; i++) {
                    this.dataGrid2[
                      i
                    ].TLG_SA_STOCK_ADJUST_M_PK = this.model_Right.PK;
                  }
                  this.gw_btnSubmit.visibled = true;
                  this.gw_btnSave.visibled = true;
                  this.gw_btnDelete.visibled = true;
                  this.gw_btnDeleteDetail.visibled = true;
                  this.gw_btnSaveDetail.visibled = true;
                  this.gw_btnLoadStock.visibled = true;
                  // this.gw_btnProcCalcAdjQty.visibled = true;
                  this.DSO_LG_5050030_2();
                  break;
                case "UPDATE":
                  this.model_Right.PK = res.data[0].PK;
                  this.model_Right.STATUS = res.data[0].STATUS;
                  this.gw_btnSubmit.visibled = true;
                  this.gw_btnSave.visibled = true;
                  this.gw_btnDelete.visibled = true;
                  this.gw_btnDeleteDetail.visibled = true;
                  this.gw_btnSaveDetail.visibled = true;
                  this.gw_btnLoadStock.visibled = true;
                  // this.gw_btnProcCalcAdjQty.visibled = true;
                  this.DSO_LG_5050030_2();
                  break;
                case "DELETE":
                  this.resetInputData();
                  break;
              }
              this.showNotification("success", "Information", "Success!");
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
    async DSO_GRD_5050030(_param) {
      const dso = {
        type: "grid",
        selpro: "LG_SEL_5050030",
        para: _param
      };
      this.dataGrid1 = await this._dsoCall(dso, "select", false);
    },
    /*NOTE: */
    LG_PRO_5050030(_param) {
      this.isProcessing = true;
      for (let i = 0; i < _param.length; i++) {
        if (!this._hasValue(_param[i])) {
          _param[i] = "";
        }
      }
      this.$axios
        .$post("dso/callproc", {
          proc: "LG_PRO_5050030",
          para: _param
        })
        .then(res => {
          if (res.success) {
            if (res.data.length) {
              let msg = res.data[0].RTN_MSG;
              this.showNotification("Finished!", "Information", msg);
              this.DSO_LG_5050030_2([this.model_Right.PK]);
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
    LG_PRO_5050030_1(_param) {
      this.isProcessing = true;
      for (let i = 0; i < _param.length; i++) {
        if (!this._hasValue(_param[i])) {
          _param[i] = "";
        }
      }
      this.$axios
        .$post("dso/callproc", {
          proc: "LG_PRO_5050030_1",
          para: _param
        })
        .then(res => {
          if (res.success) {
            if (res.data.length) {
              let msg = res.data[0].RTN_MSG;
              this.showNotification("success", "Information", msg);
              this.LG_SEL_5050030_1([this.model_Right.PK]);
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
    async LG_LST_5050030(_param) {
      const dso = {
        type: "list",
        selpro: "LG_LST_5050030",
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
        case "IN_WH":
          this.dataList.lstWarehouse = await this._dsoCall(
            dso,
            "select",
            false
          );
          this.dataList.lstWarehouse.unshift({ CODEKEY: "", CODEDESC: "All" });
          this.model_Left.v_WHSearch = "";
          this.model_Right.TLG_IN_WAREHOUSE_PK = "";
          break;
        case "WHLOCSEARCH":
          this.dataList.lstWHLOCSearch = await this._dsoCall(
            dso,
            "select",
            false
          );
          this.dataList.lstWHLOCSearch.unshift({
            CODEKEY: "",
            CODEDESC: "All"
          });
          this.model_Left.v_WHLOCSearch = "";
          /* this.model_Left.v_WHLOCSearch = "";
          this.model_Right.TLG_IN_WAREHOUSE_PK = "";*/
          break;
        case "WHLOC":
          this.dataList.lstWHLOC = await this._dsoCall(dso, "select", false);
          //this.dataList.lstWHLOC.unshift({ CODEKEY: "", CODEDESC: "All" });
          if (this.dataList.lstWHLOC.length > 0) {
            this.model_Right.TLG_IN_WHLOC_PK = this.dataList.lstWHLOC[0][
              "CODEKEY"
            ];
          }

          break;
        case "LOAD_TYPE":
          this.dataList.lstSlipType = await this._dsoCall(dso, "select", false);
          this.dataList.lstSlipType.unshift({ CODEKEY: "", CODEDESC: "" });
          this.model_Right.LOAD_TYPE = "1";
          break;

        case "CCY":
          this.dataList.lstCCY = await this._dsoCall(dso, "select", false);
          if (this.dataList.lstCCY.length > 0) {
            this.model_Right.CCY = this.dataList.lstCCY[0].CODEKEY;
          } else {
            this.dataList.lstCCY.unshift({ CODEKEY: "", CODEDESC: "" });
            this.model_Right.CCY = "";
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
