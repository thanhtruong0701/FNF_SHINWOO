<template>
  <v-container fluid class="px-0 pt-0" v-resize="onResize" >
    <v-row>
      <v-col :md="isShowLeft ? 3 : 0" class="pa-1" v-show="isShowLeft">
        <v-card  class="pa-2 py-0" outlined tile>
          <v-row align="center" justify="space-between" no-gutters>
            <v-col md="5" class="px-1 py-2">
              <date-picker :inputValue="modelSearch.v_FromDt" :label="$t('from_date')" @returnValue="modelSearch.v_FromDt = $event"></date-picker>
						</v-col>
            <v-col md="5" class="px-1 py-2">
              <date-picker :inputValue="modelSearch.v_ToDt" :label="$t('to_date')" @returnValue="modelSearch.v_ToDt = $event"></date-picker>
						</v-col>
						<v-col md="2" class="px-1 py-2" align="right">
							<v-btn icon tile dark :color="currentTheme"  @click="onClickButton('btnSearch')">
                <v-icon>mdi-magnify</v-icon>
              </v-btn>
						</v-col>
          </v-row>
          <v-row align="center" justify="space-between" no-gutters>
						<v-col md="12" class="px-1 py-2">
							<v-select id="lstCompanySearch" v-model="modelSearch.v_Company" :label="$t('company')" :items="dataList.lstCompany" item-value="CODEKEY" item-text="CODEDESC" 
                      placeholder=" "  @change="onChangeField('lstCompanySearch')" dense cache-items hide-details />
						</v-col>
					</v-row>
          <v-row align="center" justify="space-between" no-gutters>
						<v-col md="12" class="px-1 py-2">
							<v-select v-model="modelSearch.v_OutWh" :label="$t('out_wh')" :items="dataList.lstOutWH" item-value="CODEKEY" item-text="CODEDESC" 
                      placeholder=" "  dense hide-details />
						</v-col>
					</v-row>
          <v-row align="center" justify="space-between" no-gutters>
						<v-col md="12" class="px-1 py-2">
							<v-select v-model="modelSearch.v_InWh" :label="$t('in_wh')" :items="dataList.lstInWH" item-value="CODEKEY" item-text="CODEDESC" 
                      placeholder=" "  dense hide-details />
						</v-col>
					</v-row>
          <v-row align="center" justify="space-between" no-gutters>
						<v-col md="9" class="px-1 py-2">
							<v-text-field :label="$t('slip_no_search')" v-model="modelSearch.v_slip_no" placeholder=" " clearable dense hide-details  />
						</v-col>
            <v-col md="3" class="px-1 py-2">
							<v-checkbox dense hide-details class="mt-0" :color="currentTheme" :label="$t('user_yn')" v-model="modelSearch.v_user_yn" />
						</v-col>
					</v-row>
          <v-row align="center" justify="space-between" no-gutters>
            <v-col md="12" class="py-1">
              <DxDataGrid column-resizing-mode="widget" ref="refGrdSearch" 
                :allow-column-resizing="true" :cache-enabled="false" :column-auto-width="$vuetify.breakpoint.smAndDown" :data-source="dsGrdSearch" 
                :height="limitHeightGrd1" :no-data-text="$t('no_data', 'common')"
                :show-borders="true" :show-column-lines="true" :show-row-lines="true" @cell-click="onCellClickGrd1" >
                <DxColumn data-field="PK" :allow-editing="false" :visible="false" />
								<DxColumn data-field="STATUS"  :caption="$t('grd1_status')" 
                            dataType="string" :allow-editing="false" width="120" css-class="cell-align-center"/>
								<DxColumn data-field="SLIP_NO" :caption="$t('grd1_slip_no')" 
                            dataType="string" :allow-editing="false" width="120" css-class="cell-align-left"/>
								<DxColumn data-field="TR_DATE" :caption="$t('grd1_date')" 
                            data-type="date" format="yyyy-MM-dd"  :allow-editing="false" width="120" css-class="cell-align-center"/>
                <DxColumn data-field="IN_WH" :caption="$t('grd1_inwh')" 
                            dataType="string" :allow-editing="false" width="120" css-class="cell-align-left"/>
								<DxSelection mode="single" show-check-boxes-mode="none" />
                <DxPaging :enabled="false"/>
							</DxDataGrid>
            </v-col>
          </v-row>
        </v-card>
      </v-col>
      <v-col :md="isShowLeft ? 9 : 12" class="pa-1">
        <v-card class="pa-2 py-0" outlined tile>
          <v-row align="center" justify="space-between" no-gutters>
            <v-col md="1" class="px-1 py-2" align="left">
              <v-btn icon tile color="success" @click="isShowLeft = !isShowLeft" v-show="!isPopup" >
                <v-icon>{{ isShowLeft == true ? 'mdi-menu-left' : 'mdi-menu-right' }} </v-icon>
              </v-btn>
            </v-col>
            <v-col md="3" class="px-1 py-2">
              <v-text-field :label="$t('slip_no')" v-model="modelMaster.SLIP_NO" placeholder=" " readonly dense hide-details  />
            </v-col>
            <v-col md="2" class="px-1 py-2">
              <date-picker :inputValue="modelMaster.SLIP_DT" :label="$t('slip_date')" @returnValue="modelMaster.SLIP_DT = $event" readonly></date-picker>
						</v-col>
            <v-col class="px-1 py-2" md="1" align="center">
              <b style="color:red; " >{{$t(modelMaster.STATUS)}}</b>
            </v-col>
            <v-col md="5" class="px-1 py-2" align="right">
							<v-btn icon tile color="success" :disabled="gw_btnSave.disabled" @click="onClickButton('btnAddNew')" dark>
                <v-icon>mdi-plus-thick</v-icon>
							</v-btn>
							<v-btn icon v-show="!isPopup" tile color="success" :disabled="gw_btnSave.disabled" @click="onClickButton('btnSave')" dark>
								<v-icon>mdi-content-save</v-icon>
							</v-btn>
							<v-btn icon v-show="!isPopup" tile color="error" :disabled="gw_btnDelete.disabled" @click="onClickButton('btnDelete')" dark>
                <v-icon>mdi-delete</v-icon>
              </v-btn>
              <v-btn icon v-show="!isPopup" tile color="#29B6F6" :disabled="gw_btnSubmit.disabled" @click="onClickButton('btnSubmit')" dark >
                <v-icon>mdi-check</v-icon>
              </v-btn>
              <v-btn icon tile color="success" @click="onClickButton('btnPrint')" dark>
                <v-icon>mdi-file-excel</v-icon>
              </v-btn>
						</v-col>
          </v-row>
          <v-row align="center" justify="space-between" no-gutters v-show="this._hasValue(DAYS) ? true : false">
            <v-col md="2" class="px-1 py-2">
              <date-picker :inputValue="modelMaster.INPUT_DT" :label="$t('input_dt')" @returnValue="modelMaster.INPUT_DT = $event" readonly></date-picker>
            </v-col>
            <v-col md="2"  class="px-1 py-2">
              <v-menu ref="menuInputHour" :close-on-content-click="false" :return-value.sync="modelMaster.INPUT_HOUR" 
                      transition="scale-transition" offset-y max-width="290px" min-width="290px">
                <template v-slot:activator="{ on, attrs }">
                  <v-text-field v-model="modelMaster.INPUT_HOUR" :label="$t('input_hour')" 
                                readonly hide-details dense v-bind="attrs" v-on="on" ></v-text-field>
                </template>
                <v-time-picker v-model="modelMaster.INPUT_HOUR" full-width  @click:minute="$refs.menuInputHour.save(modelMaster.INPUT_HOUR)" ></v-time-picker>
              </v-menu>
            </v-col>
            <v-col md="2" class="px-1 py-2">
              <v-text-field v-model="FROM_HOUR" :label="$t('from_hour')"
                      placeholder=" " readonly hide-details dense />
            </v-col>
            <v-col md="2" class="px-1 py-2">
              <v-text-field v-model="TO_HOUR" :label="$t('to_hour')"
                      placeholder=" " readonly hide-details dense />
            </v-col>
            <v-col md="2" class="px-1 py-2">
              <v-text-field v-model="DAYS" :label="$t('days')" placeholder=" " dense hide-details readonly/>
            </v-col>
            <v-col md="2" class="px-1 py-2">
              
            </v-col>
          </v-row>
          <v-row align="center" justify="space-between" no-gutters>
            <v-col md="3" class="px-1 py-2">
              <v-text-field v-model="modelMaster.REF_NO" :label="$t('ref_no')" placeholder=" " clearable dense hide-details  />
            </v-col>
            <v-col md="3" class="px-1 py-2">
              <v-select v-model="modelMaster.SLIP_TYPE" :label="$t('slip_type')" item-value="CODEKEY" item-text="CODEDESC" :items="dataList.lstSlipType" 
                        placeholder=" "  @dblclick="onClickLabel('SLIP_TYPE')"  dense cache-items hide-details />
            </v-col>
            <v-col md="3" class="px-1 py-2">
              <v-select v-model="modelMaster.TR_TYPE" :label="$t('tr_type')" item-value="CODEKEY" item-text="CODEDESC" :items="dataList.lstTransType" 
                          placeholder=" "  dense cache-items hide-details />
            </v-col>
            <v-col md="3" class="px-1 py-2">
              <v-text-field v-model="modelMaster.CHARGER_NM" :label="$t('charger_nm')" placeholder=" " readonly clearable dense hide-details  />
            </v-col>
          </v-row>
          <v-row align="center" justify="space-between" no-gutters>
            <v-col md="6" class="py-0">
              <v-row align="center" justify="space-between" no-gutters>
                <v-col md="1" class="px-1 py-2" align="right">
                  <v-btn icon tile color="success" @click="onClickLabel('OUT_WH_PK')" dark>
                    <v-icon>mdi-information-outline</v-icon>
                  </v-btn>
                </v-col>
                <v-col md="11" class="px-1 py-2" align="left">
                  <v-select :label="$t('out_wh')" v-model="modelMaster.OUT_WH_PK" item-value="CODEKEY" item-text="CODEDESC" :items="dataList.lstOutWH" 
                      @dblclick="onClickLabel('OUT_WH_PK')"  placeholder=" " dense hide-details />
                </v-col>
              </v-row>
            </v-col>
            <v-col md="6" class="py-0">
              <v-row align="center" justify="space-between" no-gutters>
                <v-col md="1" class="px-1 py-2" align="right">
                  <v-btn icon tile color="success" @click="onClickLabel('IN_WH_PK')" dark>
                    <v-icon>mdi-information-outline</v-icon>
                  </v-btn>
                </v-col>
                <v-col md="11" class="px-1 py-2" align="left">
                  <v-select :label="$t('in_wh')" v-model="modelMaster.IN_WH_PK" item-value="CODEKEY" item-text="CODEDESC" :items="dataList.lstInWH" 
                      @dblclick="onClickLabel('IN_WH_PK')"  placeholder=" " dense hide-details />
                </v-col>
              </v-row>
            </v-col>
          </v-row>
          <v-row align="center" justify="space-between" no-gutters>
            <v-col md="6" class="py-0">
              <v-row align="center" justify="space-between" no-gutters>
                <v-col md="1" class="px-1 py-2" align="right">
                  <v-btn icon tile color="success" @click="onClickLabel('OUT_PL')" dark>
                    <v-icon>mdi-information-outline</v-icon>
                  </v-btn>
                </v-col>
                <v-col md="11" class="px-1 py-2" align="left">
                  <v-text-field :label="$t('out_pl')" v-model="modelMaster.OUT_PL" @dblclick="onClickLabel('OUT_PL')" 
                      placeholder=" " readonly clearable dense hide-details  />
                </v-col>
              </v-row>
            </v-col>
            <v-col md="6" class="py-0">
              <v-row align="center" justify="space-between" no-gutters>
                <v-col md="1" class="px-1 py-2" align="right">
                  <v-btn icon tile color="success" @click="onClickLabel('IN_PL')" dark>
                    <v-icon>mdi-information-outline</v-icon>
                  </v-btn>
                </v-col>
                <v-col md="11" class="px-1 py-2" align="left">
                  <v-text-field :label="$t('in_pl')" v-model="modelMaster.IN_PL"  @dblclick="onClickLabel('IN_PL')" 
                      placeholder=" " readonly clearable dense hide-details  />
                </v-col>
              </v-row>
            </v-col>
          </v-row>
          <v-row align="center" justify="space-between" no-gutters>
            <v-col md="2" class="px-1 py-2">
              <v-text-field :label="$t('total_amt')" v-model="modelMaster.TOTAL_AMT" type="number" clearable dense hide-details  />
            </v-col>
            <v-col md="2" class="px-1 py-2">
              <v-select v-model="modelMaster.CCY" :label="$t('ccy_ex_rate')" item-value="CODEKEY" item-text="CODEDESC" :items="dataList.lstCCY" 
                          placeholder=" "  dense cache-items hide-details />
            </v-col>
            <v-col md="2" class="px-1 py-2">
              <v-text-field :label="$t('ex_rate')" v-model="modelMaster.EX_RATE" type="number" placeholder=" " clearable dense hide-details  />
            </v-col>
            <v-col md="6" class="px-1 py-2">
              <v-textarea v-model="modelMaster.DESCRIPTION" :label="$t('description')" rows="1" placeholder=" " clearable dense hide-details />
            </v-col>
          </v-row>
          <v-row align="center" justify="space-between" class="pa-0">
            <v-col md="1" class="py-0">
              <v-btn v-show="gw_btnShowAllCol.visibled" :disabled="gw_btnShowAllCol.disabled" icon tile color="success" @click="onClickButton('btnShowAllCol')">
								<v-icon>{{gw_btnShowAllCol.value ? 'mdi-eye' : 'mdi-eye-off' }}</v-icon>
							</v-btn>
            </v-col>
            <v-col md="3" class="py-0" align="center">
              {{$t('item')+": "}} {{dsGrdDetail.length}}          
            </v-col>      
            <v-col md="3" class="py-0">
              {{$t('qty')+": "}} {{totalQty}}
            </v-col>   
            <v-col md="1" class="py-0">
              
            </v-col>
            <v-col md="4" class="py-0" align="right">
              <v-btn icon v-show="!isPopup" tile color="#78909C" @click="onClickButton('btnStock')" :title="$t('btn_stock')">
                 <v-icon>mdi-dropbox</v-icon>
              </v-btn>
              <v-btn icon v-show="!isPopup" tile color="error" @click="onClickButton('btnDeleteDetail')">
                <v-icon>mdi-delete</v-icon>
              </v-btn>
              <v-btn icon v-show="!isPopup" tile color="success" @click="onClickButton('btnSaveDetail')" >
								<v-icon>mdi-content-save</v-icon>
							</v-btn>
            </v-col>
          </v-row>
          <v-row align="center" justify="space-between" class="pa-0">
            <v-col md="12"  class="py-1">
              <DxDataGrid column-resizing-mode="widget" ref="refGrdDetail"
                :allow-column-resizing="true" :column-auto-width="$vuetify.breakpoint.smAndDown" :data-source="dsGrdDetail" 
                :height="limitHeightGrd2" :no-data-text="$t('no_data', 'common')"
                :show-borders="true" :show-column-lines="true" :show-row-lines="true" :onCellDblClick="onCellDblClickGrd2"
                @init-new-row="initNewRow" @row-inserted="rowInserted" @row-updated="checkUpdated" :onCellPrepared="onCellPrepared">

								<DxColumn data-field="SEQ"  :caption="$t('grd2_seq')" 
                            dataType="string" :allow-editing="true" width="60" css-class="cell-align-center"/>
								<DxColumn data-field="REF_NO" :caption="$t('grd2_ref_no')" 
                            dataType="string" :allow-editing="true" width="120" css-class="cell-align-left"/>
                <DxColumn data-field="REQ_ITEM_PK" :allow-editing="false" :visible="false" />
								<DxColumn data-field="REQ_ITEM_CD" :caption="$t('grd2_req_item_cd')" :visible="gw_btnShowAllCol.value"
                            dataType="string" :allow-editing="false" width="120" css-class="cell-align-left"/>
                <DxColumn data-field="REQ_ITEM_NM" :caption="$t('grd2_req_item_nm')" :visible="gw_btnShowAllCol.value"
                            dataType="string" :allow-editing="false" width="120" css-class="cell-align-left"/>
                <DxColumn data-field="TR_ITEM_PK" :allow-editing="false" :visible="false"/>
                <DxColumn data-field="TRANS_ITEM_CD" :caption="$t('grd2_trans_item_cd')" 
                            dataType="string" :allow-editing="false" width="120" css-class="cell-align-left"/>
                <DxColumn data-field="TRANS_ITEM_NM" :caption="$t('grd2_trans_item_nm')" 
                            dataType="string" :allow-editing="false" width="120" css-class="cell-align-left"/>
                <DxColumn data-field="ITEM_BC" :caption="$t('grd2_item_bc')" 
                            dataType="number" format="###,###,###" :allow-editing="false" width="120" css-class="cell-align-center"/>
                <DxColumn data-field="REQ_QTY" :caption="$t('grd2_req_qty')" :visible="gw_btnShowAllCol.value"
                            dataType="number" format="###,###,###" :allow-editing="false" width="120" css-class="cell-align-right"/>
                <DxColumn data-field="REQ_UOM" :caption="$t('grd2_req_uom')" :visible="gw_btnShowAllCol.value"
                            dataType="string" :allow-editing="false" width="60" css-class="cell-align-left"/>
                <DxColumn data-field="TRANS_QTY" :caption="$t('grd2_trans_qty')" 
                            dataType="number" format="###,###,###" :allow-editing="true" width="120" css-class="cell-align-right"/>
                <DxColumn data-field="UOM" :caption="$t('grd2_uom')" 
                            dataType="string" :allow-editing="false" width="60" css-class="cell-align-left"/>
                <DxColumn data-field="UNIT_PRICE" :caption="$t('grd2_unit_price')" :visible="gw_btnShowAllCol.value"
                            dataType="number" format="###,###,###.##" :allow-editing="false" width="120" css-class="cell-align-right"/>
                <DxColumn data-field="ITEM_AMT" :caption="$t('grd2_item_amt')" :visible="gw_btnShowAllCol.value"
                            dataType="number" format="###,###,###.##" :allow-editing="false" width="120" css-class="cell-align-right"/>
                <DxColumn data-field="VAT_RATE" :caption="$t('grd2_vat_rate')" :visible="gw_btnShowAllCol.value"
                            dataType="number" format="###,###,###.##" :allow-editing="false" width="120" css-class="cell-align-right"/>
                <DxColumn data-field="VAT_AMT" :caption="$t('grd2_vat_amt')" :visible="gw_btnShowAllCol.value"
                            dataType="number" format="###,###,###.##" :allow-editing="false" width="120" css-class="cell-align-right"/>
                <DxColumn data-field="TOTAL_AMT" :caption="$t('grd2_total_amt')" :visible="gw_btnShowAllCol.value"
                            dataType="number" format="###,###,###.##" :allow-editing="false" width="120" css-class="cell-align-right"/>
                <DxColumn data-field="LOT_NO" :caption="$t('grd2_lot_no')" 
                            dataType="string" :allow-editing="false" width="120" css-class="cell-align-left"/>
                <DxColumn data-field="PO_NO" :caption="$t('grd2_po_no')" 
                            dataType="string" :allow-editing="false" width="120" css-class="cell-align-left"/>
                <DxColumn data-field="GRADE" :caption="$t('grd2_grade')" 
                            dataType="string" :allow-editing="false" width="120" css-class="cell-align-left"/>
                <DxColumn data-field="TLG_IN_WHLOC_OUT_PK" :allow-editing="false" :visible="false" />
                <DxColumn data-field="WHLOC_OUT" :caption="$t('grd2_whloc_out')" 
                            dataType="string" :allow-editing="false" width="120" css-class="cell-align-left"/>
                <DxColumn data-field="TLG_IN_WHLOC_IN_PK" :allow-editing="false" :visible="false" />
                <DxColumn data-field="WHLOC_IN" :caption="$t('grd2_whloc_in')" 
                            dataType="string" :allow-editing="false" width="120" css-class="cell-align-left"/>
                <DxColumn data-field="DESCRIPTION" :caption="$t('grd2_description')" 
                            dataType="string" :allow-editing="true" width="120" css-class="cell-align-left"/>

								<DxEditing mode="cell" :allow-updating="true" startEditAction="dblClick" />
								<DxSelection mode="multiple" show-check-boxes-mode="none" />
                <DxPaging :enabled="false"/>
                <DxKeyboardNavigation :edit-on-key-press="true" />
							</DxDataGrid>
            </v-col>
          </v-row>
        </v-card>
      </v-col>
    </v-row>
    <current-stock-dialog ref="refCurrentStockDialog"  @callBackData="callBackCurrentStock"></current-stock-dialog>
    <warehouse-dialog ref="refWarehouse" @callBackData="callBackWarehouse"></warehouse-dialog>
    <cost-center-dialog ref="refPLCenter" :companyPK="user.TCO_COMPANY_PK" @returnData="callBackPLCenter"></cost-center-dialog>
    <logistic-code-dialog ref="refLogisticCode"  @callBackData="callBackLogisticCode"></logistic-code-dialog>
    <warehouse-location-dialog ref="refWHLoc" @callBackData="callBackLocation"></warehouse-location-dialog>
    <confirm-dialog ref="confirmDialog" @onConfirm="onClickButton('btnAgreeCF')"></confirm-dialog>
		<alert-dialog ref="alertDialog"></alert-dialog>
  </v-container>
</template>

<script>
import CellGridTextField from '@/components/table/CellGridTextField'
import CellGridSelect from '@/components/table/CellGridSelect'
import CellGridCheckbox from '@/components/table/CellGridCheckbox'
import CellGridDatePicker from '@/components/table/CellGridDatePicker'
import ConfirmDialog from '@/components/dialog/ConfirmDialog'
import AlertDialog from '@/components/dialog/AlertDialog'
import CurrentStockDialog from '@/components/dialog/CurrentStockDialog'
import CostCenterDialog from '@/components/dialog/CostCenterDialog'
import LogisticCodeDialog from '@/components/dialog/LogisticCodeDialog'
import WarehouseLocationDialog from '@/components/dialog/WarehouseLocationDialog'
import WarehouseDialog from '@/components/dialog/WarehouseDialog'
import DatePicker from '@/components/control/DatePicker';
export default {
  layout: 'default',
  middleware: 'user',

  components: { CellGridTextField, CellGridSelect, CellGridCheckbox, CellGridDatePicker, 
                ConfirmDialog, AlertDialog, CurrentStockDialog, CostCenterDialog, 
                LogisticCodeDialog, WarehouseLocationDialog, WarehouseDialog,
                'date-picker': DatePicker, },
  data: () => ({
    dataList: { lstCompany: [], lstInWH: [], lstOutWH: [], lstSlipType: [], lstTransType: [], lstCCY: []},

    modelSearch : {v_FromDt: "", v_ToDt: "", v_Company: "", v_OutWh: "", v_InWh: "", v_slip_no: "", v_user_yn: true},

    modelMaster: {ACTION:"", PK: "", SLIP_NO: "", SLIP_DT: "", INPUT_DT: "", INPUT_HOUR: "00:00",  REF_NO: "", CHARGER_NM: "",
                  OUT_WH_PK: "0", IN_WH_PK: "0", SLIP_TYPE: "", TR_TYPE: "", TOTAL_AMT: 0, CCY: "", EX_RATE: 0, STATUS: "", OUT_PL: "", IN_PL: "",
                  CHARGER_PK: "", OUT_PL_PK: "", IN_PL_PK: "", DESCRIPTION: "", TCO_COMPANY_PK: ""},
    FROM_HOUR: "", 
    TO_HOUR: "", 
    DAYS: "",
    dsGrdSearch: [],

    dsGrdDetail: [],
    objClick: "",

    totalQty: 0,
    isShowLeft: true,
    isPopup: false,

    gw_btnSubmit: { disabled: false, visibled: true},
    gw_btnSave: { disabled: false, visibled: true},
    gw_btnDelete: { disabled: false, visibled: true},
    gw_btnDeleteDetail: { disabled: false, visibled: true},
    gw_btnSaveDetail: { disabled: false, visibled: true},
    gw_btnStock: { disabled: false, visibled: true},
    gw_btnShowAllCol: {disabled: false, visibled: true, value: false},

    cellDblClickGrdDetail: {},
  }),
  created() {
		/*TODO: */

  },
  watch: {
    
  },
  mounted(){
    /*TODO: */
    let today = new Date();
    this.modelSearch.v_FromDt = this._formatYYYYMM(today,'-')+'-01';
    this.modelSearch.v_ToDt = this._CurrentDate('-');
    this.modelMaster.CHARGER_PK = this.user.THR_ABEMP_PK;
    this.modelMaster.CHARGER_NM = this.user.USER_NAME;
    this.modelMaster.SLIP_DT = this._CurrentDate('-');
    this.modelMaster.INPUT_DT = this._CurrentDate('-');
    this.modelMaster.INPUT_HOUR = (today.getHours() <10 ? "0"+today.getHours() : today.getHours() )+":" 
                                  +(today.getMinutes()<10? "0"+today.getMinutes(): today.getMinutes());
    
    this.getListCodes();
  },
  computed: {
    user() { return this.$store.getters["auth/user"] },
    limitHeightGrd1() { return this.windowHeight-340 },
    limitHeightGrd2() { return this.windowHeight-440 + (this._hasValue(this.DAYS) ? 0 : 45)},
	},
  methods: {
    async getListCodes() {
      this.LG_LST_5040045( ["COMPANY","",this.user.PK]);
      this.LG_LST_5040045( ["CCY",this.modelSearch.v_Company,this.user.PK]);
      this.LG_LST_5040045( ["SLIP_TYPE",this.modelSearch.v_Company,this.user.PK]);
      this.LG_LST_5040045( ["TR_TYPE",this.modelSearch.v_Company,this.user.PK]);
      const lstTemp = await this._getCommonCode( 'LGIN0310',  this.user.TCO_COMPANY_PK  );
      if(lstTemp){
        if(lstTemp.length == 0) return;

        this.FROM_HOUR = lstTemp[0].VAL1;
        this.TO_HOUR = lstTemp[0].VAL2;
        this.DAYS = lstTemp[0].NUM1;
      }
    },
    resetInputData(){
      this.modelMaster= {ACTION: "", PK: "", SLIP_NO: "", SLIP_DT: "", INPUT_DT: "", INPUT_HOUR: "", REF_NO: "", 
                  CHARGER_NM:this.user.USER_NAME, OUT_PL_PK: "", IN_PL_PK: "", DESCRIPTION: "", TCO_COMPANY_PK: "",
                  OUT_WH_PK: "0", IN_WH_PK: "0", TR_TYPE: "", TOTAL_AMT: 0, CCY: "", EX_RATE: 1, STATUS: "",
                  CHARGER_PK: this.user.THR_ABEMP_PK};


      let today = new Date();
      this.modelMaster.INPUT_HOUR = (today.getHours() <10 ? "0"+today.getHours() : today.getHours() )+":" 
                                  +(today.getMinutes()<10? "0"+today.getMinutes(): today.getMinutes());
      this.modelMaster.INPUT_DT = this._CurrentDate('-');
      this.modelMaster.SLIP_DT = this._CurrentDate('-');
      this.modelMaster.SLIP_TYPE = this.dataList.lstSlipType.length>0 ? this.dataList.lstSlipType[0].CODEKEY : "";
      this.modelMaster.TR_TYPE = this.dataList.lstTransType.length>0 ? this.dataList.lstTransType[0].CODEKEY : "";
      this.modelMaster.CCY = this.dataList.lstCCY.length>0 ? this.dataList.lstCCY[0].CODEKEY : "";

      this.dsGrdDetail = [];

      this.gw_btnSubmit.visibled = true;
      this.gw_btnSave.visibled = true;
      this.gw_btnDelete.visibled = true;
		},
    onClickButton(obj){
      switch(obj){
        case 'btnSearch':
          this.$refs.refGrdSearch.instance.deselectAll();
          this.DSO_GRD_5040045([ this.modelSearch.v_OutWh, this.modelSearch.v_InWh, this.modelSearch.v_slip_no, this.modelSearch.v_FromDt.replace(/-/g,''), this.modelSearch.v_ToDt.replace(/-/g,''), 
                                this.user.THR_ABEMP_PK, this.modelSearch.v_user_yn ? 'Y' : 'N', this.modelSearch.v_Company, this.user.PK]);
          break;
        case 'btnAddNew':
          this.resetInputData();
          this.modelMaster.ACTION = "INSERT";
          break;
        case 'btnSave':
          if(this.onSaveValidate()){
            this.objClick = 'btnSave';
            this.$refs.confirmDialog.showConfirm(this.$t('msg_do_you_want_save'));
          }
          
          break;
        case 'btnDelete':
          this.objClick = "btnDelete";
					this.$refs.confirmDialog.showConfirm(this.$t("msg_do_you_want_delete"),"warning");
          break;
        case 'btnSubmit':
          this.objClick = "btnSubmit";
					this.$refs.confirmDialog.showConfirm(this.$t("do_you_want_submit"));
          break;
        case 'btnPrint':
          this.objClick = 'btnPrint';
          break;
        case 'btnDeleteDetail':
          this.objClick = 'btnDeleteDetail';
          this.$refs.confirmDialog.showConfirm(this.$t("msg_do_you_want_delete"),"warning");
          break;
        case 'btnStock':
          if(this.modelMaster.OUT_WH_PK != ''){
            this.$refs.refCurrentStockDialog.dialogIsShow = true;
            this.$refs.refCurrentStockDialog.gw_Wh.value = this.modelMaster.OUT_WH_PK;
            this.$refs.refCurrentStockDialog.gw_Wh.disabled = true;
            this.$refs.refCurrentStockDialog.gw_StockDate.disabled = true;
            this.$refs.refCurrentStockDialog.dsGrdSearch = [];
            this.$refs.refCurrentStockDialog.dsGrdDetail = [];
          }else{
            this.$refs.alertDialog.showAlert("error", "Error Occurs", this.$t("msg_pls_select_out_warehouse_first"));
          }
          
          /*this.dsGrdDetail.unshift({
            _rowstatus: 'i', PK: "", SEQ: (this.dsGrdDetail.length+1)
          })*/
          break;
        case 'btnSaveDetail':
          if(this.onSaveValidate()){
            this.objClick = 'btnSaveDetail';
            this.$refs.confirmDialog.showConfirm( this.$t('msg_do_you_want_save'));
          }
          break;
        case 'btnAgreeCF':
          if(this.objClick=="btnSave"){
            if(this.modelMaster.PK == ""){
              this.modelMaster.ACTION = "INSERT";
              this.modelMaster._rowstatus = "INSERT";
						}else{
              this.modelMaster._rowstatus = "UPDATE";
							this.modelMaster.ACTION = "UPDATE";
            }
            this.DSO_LG_5040045_1('update');
          }
          else if(this.objClick == "btnDelete"){
            this.modelMaster.ACTION = "DELETE";
            this.modelMaster._rowstatus = "DELETE";
            this.DSO_LG_5040045_1('update');
          }
          else if(this.objClick=="btnSaveDetail"){
            if(this.modelMaster.PK != ""){
              this.DSO_LG_5040045_2();
            }else{
              this.objClick = "btnSave";
              this.onClickButton('btnAgreeCF');

              //this.$refs.alertDialog.showAlert("error", "Error", "PLEASE_SAVE_MASTER_FIRST");
            }
          }
          else if(this.objClick == "btnSubmit"){
            this.LG_PRO_5040045_1('update');
          }
          else if(this.objClick =="btnDeleteDetail"){
            let arrRowSelected =  this.$refs.refGrdDetail.instance.getSelectedRowsData();
            let isUpdate = false;
            for(let i = 0; i < arrRowSelected.length; i++){
              if(this._hasValue(arrRowSelected[i].PK)){
                let arrIdx = this.dsGrdDetail.findIndex(e => e.PK == arrRowSelected[i].PK);
                this.dsGrdDetail[arrIdx]._rowstatus = 'd';
                isUpdate = true;
              }else{
                let arrIdx = this.dsGrdDetail.findIndex(e => e.RowID == arrRowSelected[i].RowID);
                this.dsGrdDetail.splice(arrIdx,1);
              }
            }
            if(isUpdate){
              this.DSO_LG_5040045_2();
            }
          }
          break;
        case 'btnShowAllCol':
              this.gw_btnShowAllCol.value = !this.gw_btnShowAllCol.value;

            break;
      }
    },
    onClickLabel(obj){
      switch(obj){
        case 'OUT_WH_PK':
          this.objClick = "OUT_WH_PK";
          this.$refs.refWarehouse.dialogIsShow = true;
          this.$refs.refWarehouse.gw_InOut_type.value = "OUT";
          break;
        case 'IN_WH_PK':
          this.objClick = "IN_WH_PK";
          this.$refs.refWarehouse.dialogIsShow = true;
          this.$refs.refWarehouse.gw_InOut_type.value = "IN";
          break;
        case 'OUT_PL':
          this.objClick = "OUT_PL";
          this.$refs.refPLCenter.dialogIsShow = true;
          break;
        case 'IN_PL':
          this.objClick = "IN_PL";
          this.$refs.refPLCenter.dialogIsShow = true;
          break;
        case 'SLIP_TYPE':
          this.objClick = "SLIP_TYPE";
          this.$refs.refLogisticCode.dialogIsShow = true;
          this.$refs.refLogisticCode.gw_GroupCode.value= "LGIN0305";
          break;
      }
    },
    onChangeField(obj){
      switch(obj){
        case 'lstCompanySearch':
          this.LG_LST_5040045( ["IN_WH",this.modelSearch.v_Company,this.user.PK]);
          this.LG_LST_5040045( ["OUT_WH",this.modelSearch.v_Company,this.user.PK]);
          break;
      }
    },
    onCellClickGrd1(_event){
      if(_event.data){
        this.modelMaster.PK = _event.data.PK;
        this.DSO_LG_5040045_1('select');
        this.DSO_LG_5040045_2('select');
      }
    },
    onCellDblClickGrd2(_event){
      switch(_event.column.dataField){
        case 'WHLOC_OUT':
          this.$refs.refWHLoc.dialogIsShow = true;
          this.$refs.refWHLoc.gw_WarehousePK.value = this.modelMaster.OUT_WH_PK;
          this.$refs.refWHLoc.gw_WarehouseRefPK.value = this.modelMaster.IN_WH_PK;
          this.objClick = 'GrdDetail_Cell_WHLOC_OUT';
          this.cellDblClickGrdDetail = _event;
          break;
        case 'WHLOC_IN':
          this.$refs.refWHLoc.dialogIsShow = true;
          this.$refs.refWHLoc.gw_WarehousePK.value = this.modelMaster.IN_WH_PK;
          this.$refs.refWHLoc.gw_WarehouseRefPK.value = this.modelMaster.OUT_WH_PK;
          this.objClick = 'GrdDetail_Cell_WHLOC_IN';
          this.cellDblClickGrdDetail = _event;
          break;
        case 'TRANS_ITEM_CD':

          break;
        case 'TRANS_ITEM_NM':

          break;
      }
    },
    onSaveValidate(){
      if(this.modelMaster.OUT_WH_PK == ""){
        this.$refs.alertDialog.showAlert("error", "Error", this.$t("msg_please_input_out_wh"));
        return false;
      }else if(this.modelMaster.IN_WH_PK == ""){
        this.$refs.alertDialog.showAlert("error", "Error", this.$t("msg_please_input_in_wh"));
        return false;
      }
      return true;
    },
    callBackLogisticCode(objData){
      
    },
    callBackCurrentStock(objData){
      if(objData){
        objData.forEach(item => {
          let insertRow = {};
          insertRow.SEQ = (this.dsGrdDetail.length+1);
          insertRow.REF_NO = "";
          insertRow.TRANS_ITEM_CD = item.ITEM_CODE;
          insertRow.TRANS_ITEM_NM = item.ITEM_NAME;
          insertRow.ITEM_BC = "";
          insertRow.TRANS_QTY = item.STOCK_QTY;
          insertRow.UOM = item.UOM;
          insertRow.REF_QTY = item.REF_QTY;
          insertRow.REF_UOM = item.REF_UOM;
          insertRow.REF_QTY_2 = item.REF_QTY_2;
          insertRow.REF_UOM_2 = item.REF_UOM_2;
          insertRow.UNIT_PRICE = 0;
          insertRow.ITEM_AMT = 0;
          insertRow.VAT_RATE = 0;
          insertRow.VAT_AMT = 0;
          insertRow.TOTAL_AMT = 0;
          insertRow.LOT_NO = item.LOT_NO;
          insertRow.PO_NO = item.PO_NO;
          insertRow.GRADE = item.GRADE;
          insertRow.WHLOC_OUT = item.LOC_NAME;
          insertRow.WHLOC_IN = "";
          insertRow.DESCRIPTION = "";
          insertRow.TLG_ST_TRANSFER_M_PK = this.modelMaster.PK;
          insertRow.TLG_IN_WHLOC_OUT_PK = item.TLG_IN_WHLOC_PK;
          insertRow.TLG_IN_WHLOC_IN_PK = ""; 
          insertRow.REQ_ITEM_PK = "";
          insertRow.TR_ITEM_PK = item.TLG_IT_ITEM_PK;
          insertRow.REF_TABLE_NM = "";
          insertRow.REF_TABLE_PK = "";
          insertRow.TLG_SA_SALEORDER_M_PK = item.TLG_SA_SALEORDER_M_PK;
          insertRow._rowstatus = "I";
          insertRow.RowID = this._uniqueID();
          this.calculateAmt(insertRow);
          this.dsGrdDetail.unshift(insertRow);
        });
      }
    },
    callBackPLCenter(objData){
      if(objData){
        switch(this.objClick){
          case 'OUT_PL':
            this.modelMaster.OUT_PL_PK = objData.PK;
            this.modelMaster.OUT_PL = objData.CODE +" * "+ objData.NAME;
            break;
          case 'IN_PL':
            this.modelMaster.IN_PL_PK = objData.PK;
            this.modelMaster.IN_PL = objData.CODE +" * "+ objData.NAME;
            break;
        }
      }
    },
    callBackLocation(objData){
      if(objData){
        switch(this.objClick){
          case 'GrdDetail_Cell_WHLOC_OUT':
            this.$refs.refGrdDetail.instance.cellValue(this.cellDblClickGrdDetail.rowIndex,"TLG_IN_WHLOC_OUT_PK", objData.TLG_IN_WHLOC_PK);
            this.$refs.refGrdDetail.instance.cellValue(this.cellDblClickGrdDetail.rowIndex,"WHLOC_OUT", objData.LOC_NAME);
            this.$refs.refGrdDetail.instance.saveEditData();
            break;
          case 'GrdDetail_Cell_WHLOC_IN':
            this.$refs.refGrdDetail.instance.cellValue(this.cellDblClickGrdDetail.rowIndex,"TLG_IN_WHLOC_IN_PK", objData.TLG_IN_WHLOC_PK);
            this.$refs.refGrdDetail.instance.cellValue(this.cellDblClickGrdDetail.rowIndex,"WHLOC_IN", objData.LOC_NAME);
            this.$refs.refGrdDetail.instance.saveEditData();
            break;
        }
      }
    },
    callBackWarehouse(objData){
      if(objData){
        switch(this.objClick){
          case 'IN_WH_PK':
            this.modelMaster.IN_WH_PK = objData.PK;
            break;
          case 'OUT_WH_PK':
            this.modelMaster.OUT_WH_PK = objData.PK;
            break;
        }
      }
    },
    initNewRow(e) {
      e.data._rowstatus = "I";
    },

    rowInserted(e) {
      this.dsGrdDetail.unshift(e.data);
      this.dsGrdDetail.pop();
    },

    checkUpdated(e) {
      if (!e.cancel) {
        if (e.data._rowstatus !== "I") {
          e.data._rowstatus = "U";
        }
        this.calculateAmt(e.data);
      }
      this.totalQty = this.dsGrdDetail.map(item => item.TRANS_QTY).reduce((prev, next) => prev + next);
    },
    calculateAmt(item){
      var trans_qty = Number(item.TRANS_QTY);
      var u_price = Number(item.UNIT_PRICE);

      var item_amt = trans_qty*u_price;
      var vat_rate = this._hasValue(this.modelMaster.VAT_RATE) ? Number(this.modelMaster.VAT_RATE)/100 : 0;
      var vat_amt = item_amt * vat_rate;

      var total_amt = item_amt + vat_amt;

      item.ITEM_AMT = item_amt;
      item.VAT_AMT = vat_amt;
      item.TOTAL_AMT = total_amt;
    },
    /*NOTE: */
    async DSO_LG_5040045_2(action = 'update') {
      
      //const dataIsModified = this.dsGrdDetail.some(x => x._rowstatus !== "")
      this.$refs.refGrdDetail.instance.saveEditData();
      const dso = {
        type: 'grid',
        selpro: 'LG_SEL_5040045_2',
        updpro: 'LG_UPD_5040045_2',
        para: [ this.modelMaster.PK ],
        elname: [ '_rowstatus', 'PK', 'SEQ', 'REF_NO', 'REQ_ITEM_PK', 'TR_ITEM_PK', 'TRANS_ITEM_CD', 'REQ_QTY', 'REQ_UOM', 'TRANS_QTY', 'UOM', 'REF_QTY', 'REF_UOM',
                  'UNIT_PRICE', 'ITEM_AMT', 'VAT_RATE', 'VAT_AMT', 'TOTAL_AMT', 'LOT_NO', 'PO_NO', 'GRADE', 'TLG_ST_TRANSFER_REQ_D_PK', 'DESCRIPTION',
                  'TLG_ST_TRANSFER_M_PK', 'TLG_PO_PO_D_PK', 'REF_TABLE_NM', 'REF_TABLE_PK', 'TLG_SA_SALEORDER_M_PK', 'TLG_IN_WHLOC_IN_PK', 'TLG_IN_WHLOC_OUT_PK'],
        data: this.dsGrdDetail
      }
      const result = await this._dsoCall(dso, action, false);
      if(result){
        this.dsGrdDetail = result;
        this.totalQty = this.dsGrdDetail.map(item => item.TRANS_QTY).reduce((prev, next) => prev + next);
        if(action == 'update'){
          this.DSO_LG_5040045_1('select');
        }
      }
    },
    async DSO_LG_5040045_1(action = 'update') {
      
      //const dataIsModified = this.dsGrdDetail.some(x => x._rowstatus !== "")
      this.$refs.refGrdDetail.instance.saveEditData();
      const dso = {
        type: 'control',
        selpro: 'LG_SEL_5040045_1',
        updpro: 'LG_UPD_5040045_1',
        para: [ this.modelMaster.PK ],
        elname: [ '_rowstatus', 'PK', 'SLIP_NO', 'SLIP_DT', 'STATUS', 'CHARGER_PK', 'CHARGER_NM', 'OUT_WH_PK',
                  'IN_WH_PK', 'OUT_PL_PK', 'OUT_PL', 'IN_PL_PK', 'IN_PL', 'REF_NO', 'DESCRIPTION', 'TOTAL_AMT',
                  'CCY', 'EX_RATE', 'TR_TYPE', 'SLIP_TYPE', 'INPUT_DT', 'INPUT_HOUR', 'TCO_COMPANY_PK'],
        data: this.modelMaster
      }
      let row = await this._dsoCall(dso, action, false);
      
      if (row) {
        if(this.modelMaster._rowstatus == "DELETE"){
          this.resetInputData();
        }else{
          this.modelMaster = { ...row };
            if(action == 'update'){
            for(let i = 0; i < this.dsGrdDetail.length; i++){
              this.dsGrdDetail[i].TLG_ST_TRANSFER_M_PK = this.modelMaster.PK;
            }
            this.DSO_LG_5040045_2();
          }
        }
      }
    },
    onCellPrepared(e) {
      if (e.rowType == "data" && e.column.dataField == "TRANS_QTY") {
        let colorEnableEdit = this.modelMaster.STATUS == "APPROVED" ? "" : "#E6EE9C";
        //this.$refs.refGrdDetail.instance.getCellElement(e.rowIndex,"EX_QTY").style.backgroundColor = colorEnableEdit;
        e.cellElement.style.backgroundColor = colorEnableEdit;
      }
    },
    /*NOTE: */
		async DSO_GRD_5040045(_param) {
      const dso = {
        type: 'grid',
        selpro: 'LG_SEL_5040045',
        para: _param
      }
      this.dsGrdSearch = await this._dsoCall(dso, 'select', false);
    },
    /*NOTE: */
    async LG_PRO_5040045_1(action = 'update') {
      const dso = {
        type: 'process',
        updpro: 'LG_PRO_5040045_1',
        para: [this.modelMaster.PK],
      }
      let row = await this._dsoCall(dso, action, false);
      if (row) {
        this.showNotification("success", "Information", this.$t('success'));
        this.DSO_LG_5040045_1('select');
      }
    },
    /*NOTE: */
		async LG_LST_5040045(_param) {
			const dso = {
        type: 'list',
        selpro: 'LG_LST_5040045',
        para: _param
			}
			switch(_param[0]){
        case "COMPANY":
          this.dataList.lstCompany = await this._dsoCall(dso, 'select', false);
          this.dataList.lstCompany.unshift({CODEKEY: "", CODEDESC: "All"});
          this.modelSearch.v_Company = "";
          this.onChangeField('lstCompanySearch');
        break;
        case "IN_WH":
          this.dataList.lstInWH = await this._dsoCall(dso, 'select', false);
          this.dataList.lstInWH.unshift({CODEKEY: "", CODEDESC: "All"});
          this.modelSearch.v_InWh = "";
          this.modelMaster.IN_WH_PK = "";
          break;
        case "OUT_WH":
          this.dataList.lstOutWH = await this._dsoCall(dso, 'select', false);
          this.dataList.lstOutWH.unshift({CODEKEY: "", CODEDESC: "All"});
          this.modelSearch.v_OutWh = "";
          this.modelMaster.OUT_WH_PK = "";
          break;
        case 'SLIP_TYPE':
          this.dataList.lstSlipType = await this._dsoCall(dso, 'select', false);
          this.dataList.lstSlipType.unshift({CODEKEY: "", CODEDESC: ""});
          this.modelMaster.SLIP_TYPE = "";
          break;
        case 'TR_TYPE':
          this.dataList.lstTransType = await this._dsoCall(dso, 'select', false);
          if(this.dataList.lstTransType.length>0){
            this.modelMaster.TR_TYPE = this.dataList.lstTransType[0].CODEKEY;
          }else{
            this.dataList.lstTransType.unshift({CODEKEY: "", CODEDESC: ""});
            this.modelMaster.TR_TYPE = "";
          }
          break;
        case 'CCY':
          this.dataList.lstCCY = await this._dsoCall(dso, 'select', false);
          if(this.dataList.lstCCY.length>0){
            this.modelMaster.CCY = this.dataList.lstCCY[0].CODEKEY;
          }else{
            this.dataList.lstCCY.unshift({CODEKEY: "", CODEDESC: ""});
            this.modelMaster.CCY = "";
          }
          break;
      }
		},
  }
}
</script>
