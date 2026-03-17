<template>
  <v-container fluid class="px-0 pt-0" v-resize="onResize" >
    <v-row>
      <v-col md="3" class="pa-1">
        <v-card  class="pa-2 py-0" outlined tile>
          <v-row align="center" justify="space-between" no-gutters>
            <v-col md="5" class="px-1 py-2">
              <date-picker :inputValue="model_Left.v_FromDt" :label="$t('from_date')" @returnValue="model_Left.v_FromDt = $event"></date-picker>
						</v-col>
            <v-col md="5" class="px-1 py-2">
              <date-picker :inputValue="model_Left.v_ToDt" :label="$t('to_date')" @returnValue="model_Left.v_ToDt = $event"></date-picker>
						</v-col>
						<v-col md="2" class="px-1 py-2">
							<v-btn icon tile dark :color="currentTheme"  @click="onClickButton('btnSearch')">
                <v-icon>mdi-magnify</v-icon>
              </v-btn>
						</v-col>
          </v-row>
          <v-row align="center" justify="space-between" no-gutters>
						<v-col md="12" class="px-1 py-2">
							<v-select id="lstCompanySearch" v-model="model_Left.v_Company" :label="$t('company')" :items="dataList.lstCompany" item-value="CODEKEY" item-text="CODEDESC" 
                        @change="onChangeField('lstCompanySearch')" placeholder=" " dense cache-items hide-details  />
						</v-col>
					</v-row>
          <v-row align="center" justify="space-between" no-gutters>
						<v-col md="12" class="px-1 py-2">
							<v-select v-model="model_Left.v_WH" :label="$t('warehouse')" :items="dataList.lstWH" item-value="CODEKEY" item-text="CODEDESC" 
                      placeholder=" "  dense hide-details  />
						</v-col>
					</v-row>
          <v-row align="center" justify="space-between" no-gutters>
						<v-col md="9" class="px-1 py-2">
							<v-text-field :label="$t('slip_no_search')" v-model="model_Left.v_slip_no"  placeholder=" " clearable dense hide-details   />
						</v-col>
            <v-col md="3" class="px-1 py-2">
							<v-checkbox dense hide-details class="mt-0" :color="currentTheme" :label="$t('user_yn')" v-model="model_Left.v_user_yn" />
						</v-col>
					</v-row>
          <v-row align="center" justify="space-between" no-gutters>
            <v-col md="12" class="py-1">
              <DxDataGrid column-resizing-mode="widget" ref="refGrdSearch" 
                :allow-column-resizing="true" :cache-enabled="false" :column-auto-width="$vuetify.breakpoint.smAndDown" :data-source="dsGrdSearch" 
                :height="limitHeightGrdSearch" :no-data-text="$t('no_data', 'common')"
                :show-borders="true" :show-column-lines="true" :show-row-lines="true" @cell-click="onCellClickGrdSearch" >
                <DxColumn data-field="PK" :allow-editing="false" :visible="false" />
								<DxColumn data-field="STATUS" :caption="$t('grd1_status')" 
                            dataType="string" :allow-editing="false" width="80" css-class="cell-align-center"/>
								<DxColumn data-field="SLIP_NO" :caption="$t('grd1_slip_no')" 
                            dataType="string" :allow-editing="false" width="100" css-class="cell-align-left"/>
								<DxColumn data-field="RE_DATE" :caption="$t('grd1_date')" 
                            data-type="date" format="yyyy-MM-dd"  :allow-editing="false" width="80" css-class="cell-align-center"/>
                <DxColumn data-field="RE_WH" :caption="$t('grd1_rewh')" 
                            dataType="string" :allow-editing="false" width="100" css-class="cell-align-left"/>
                <DxColumn data-field="PARTNER_NM" :caption="$t('grd1_partner')" 
                            dataType="string" :allow-editing="false" width="120" css-class="cell-align-left"/>
								<DxSelection mode="single" show-check-boxes-mode="none" />
                <DxPaging :enabled="false"/>
							</DxDataGrid>
            </v-col>
          </v-row>
        </v-card>
      </v-col>
      <v-col md="9" class="pa-1">
        <v-card  class="pa-2 py-0"  outlined tile>
          <v-row align="center" justify="space-between" no-gutters>
            <v-col md="4" class="px-1 py-2">
              <v-text-field :label="$t('slip_no')" v-model="modelMaster.SLIP_NO" placeholder=" " readonly dense hide-details   />
            </v-col>
            <v-col md="2" class="px-1 py-2">
              <date-picker :inputValue="modelMaster.SLIP_DT" :label="$t('slip_date')" @returnValue="modelMaster.SLIP_DT = $event" readonly placeholder=" "></date-picker>
						</v-col>
            <v-col class="px-1 py-2" md="1" align="center">
              <b style="color:red; " >{{$t(modelMaster.STATUS)}}</b>
            </v-col>
            <v-col md="5" class="px-1 py-2" align="right">
							<v-btn icon tile color="success" :disabled="gw_btnSave.disabled" @click="onClickButton('btnAddNew')" dark>
                <v-icon>mdi-plus-thick</v-icon>
							</v-btn>
							<v-btn icon v-show="gw_btnSave.visibled" tile color="success" :disabled="gw_btnSave.disabled" @click="onClickButton('btnSave')" dark>
								<v-icon>mdi-content-save</v-icon>
							</v-btn>
							<v-btn icon v-show="gw_btnDelete.visibled" tile color="error" :disabled="gw_btnDelete.disabled" @click="onClickButton('btnDelete')" dark>
                <v-icon>mdi-delete</v-icon>
              </v-btn>
              <v-btn icon v-show="gw_btnSubmit.visibled" tile color="#29B6F6" :disabled="gw_btnSubmit.disabled" @click="onClickButton('btnSubmit')" dark >
                <v-icon>mdi-check</v-icon>
              </v-btn>
              <v-btn icon tile color="success" @click="onClickButton('btnPrint')" dark>
                <v-icon>mdi-file-excel</v-icon>
              </v-btn>
						</v-col>
          </v-row>
          <v-row align="center" justify="space-between" no-gutters v-show="this._hasValue(DAYS) ? true : false">
            <v-col md="2" class="px-1 py-2">
              <date-picker :inputValue="modelMaster.INPUT_DT" :label="$t('input_dt')" @returnValue="modelMaster.INPUT_DT = $event" placeholder=" "></date-picker>
            </v-col>
            <v-col md="2"  class="px-1 py-2">
              <v-menu ref="menuInputHour" :close-on-content-click="false" :return-value.sync="modelMaster.INPUT_HOUR" 
                      transition="scale-transition" offset-y max-width="290px" min-width="290px">
                <template v-slot:activator="{ on, attrs }">
                  <v-text-field v-model="modelMaster.INPUT_HOUR" :label="$t('input_hour')" 
                              placeholder=" "  readonly hide-details  dense v-bind="attrs" v-on="on" ></v-text-field>
                </template>
                <v-time-picker v-model="modelMaster.INPUT_HOUR" full-width  @click:minute="$refs.menuInputHour.save(modelMaster.INPUT_HOUR)" ></v-time-picker>
              </v-menu>
            </v-col>
            <v-col md="2" class="px-1 py-2">
              <v-text-field v-model="FROM_HOUR" :label="$t('from_hour')"
                              placeholder=" "  readonly hide-details  dense  ></v-text-field>
            </v-col>
            <v-col md="2" class="px-1 py-2">
              <v-text-field v-model="TO_HOUR" :label="$t('to_hour')" 
                              placeholder=" "  readonly hide-details  dense ></v-text-field>
            </v-col>
            <v-col md="2" class="px-1 py-2">
              <v-text-field v-model="DAYS" :label="$t('days')" placeholder=" " readonly clearable dense hide-details/>
            </v-col>
            <v-col md="2" class="px-1 py-2">
              
            </v-col>
          </v-row>
          <v-row align="center" justify="space-between" no-gutters>
            <v-col md="4" class="px-1 py-2">
              <v-text-field v-model="modelMaster.REF_NO" :label="$t('ref_no')" placeholder=" " clearable dense hide-details   />
            </v-col>
            <v-col md="4" class="px-1 py-2">
              <v-select v-model="modelMaster.SLIP_TYPE" :label="$t('slip_type')" item-value="CODEKEY" item-text="CODEDESC" :items="dataList.lstSlipType" 
                          placeholder=" "  dense cache-items hide-details  />
            </v-col>
            <v-col md="4" class="px-1 py-2">
              <v-text-field v-model="modelMaster.CHARGER_NM" :label="$t('charger_nm')" placeholder=" " readonly dense hide-details   />
            </v-col>
          </v-row>
          <v-row align="center" justify="space-between" no-gutters>
            <v-col md="4" class="px-1 py-0">
              <v-row align="center" justify="space-between" no-gutters>
                <v-col md="2" class="px-1 py-2" align="right">
                  <v-btn icon tile color="success" @click="onClickLabel('RE_WH_PK')" dark>
                    <v-icon>mdi-information-outline</v-icon>
                  </v-btn>
                </v-col>
                <v-col md="10" class="px-1 py-2" align="left">
                  <v-select v-model="modelMaster.RE_WH_PK" :label="$t('warehouse')" item-value="CODEKEY" item-text="CODEDESC" :items="dataList.lstWH" 
                        @dblclick="onClickLabel('RE_WH_PK')" placeholder=" " dense hide-details  />
                </v-col>
              </v-row>
            </v-col>
            <v-col md="4" class="px-1 py-0">
              <v-row align="center" justify="space-between" no-gutters>
                <v-col md="2" class="px-1 py-2" align="right">
                  <v-btn icon tile color="success" @click="onClickLabel('PARTNER')" dark>
                    <v-icon>mdi-information-outline</v-icon>
                  </v-btn>
                </v-col>
                <v-col md="10" class="px-1 py-2" align="left">
                  <v-text-field v-model="modelMaster.PARTNER_NM" :label="$t('partner')" @dblclick="onClickLabel('PARTNER')" 
                        placeholder=" " readonly clearable dense hide-details   />
                </v-col>
              </v-row>
            </v-col>
            <v-col md="4" class="px-1 py-0">
              <v-row align="center" justify="space-between" no-gutters>
                <v-col md="2" class="px-1 py-2" align="right">
                  <v-btn icon tile color="success" @click="onClickLabel('PL_NM')" dark>
                    <v-icon>mdi-information-outline</v-icon>
                  </v-btn>
                </v-col>
                <v-col md="10" class="px-1 py-2" align="left">
                  <v-text-field v-model="modelMaster.PL_NM" :label="$t('pl_nm')" @dblclick="onClickLabel('PL_NM')" 
                        placeholder=" " readonly clearable dense hide-details   />
                </v-col>
              </v-row>
            </v-col>
          </v-row>
          <v-row align="center" justify="space-between" no-gutters>
            <v-col md="2" class="px-1 py-2" align="right">
              <v-text-field :label="$t('total_amt')" v-model="modelMaster.TOTAL_AMT" type="number" placeholder=" " clearable dense hide-details   />
            </v-col>
            <v-col md="2" class="px-1 py-2">
              <v-select v-model="modelMaster.CCY" :label="$t('ccy_ex_rate')" item-value="CODEKEY" item-text="CODEDESC" :items="dataList.lstCCY" 
                          placeholder=" "  dense cache-items hide-details  />
            </v-col>
            <v-col md="2" class="px-1 py-2">
              <v-text-field :label="$t('ex_rate')" v-model="modelMaster.EX_RATE" type="number" placeholder=" " clearable dense hide-details   />
            </v-col>
            <v-col md="6" class="px-1 py-2">
              <v-textarea v-model="modelMaster.DESCRIPTION" :label="$t('description')" rows="1" placeholder=" " clearable dense hide-details   />
            </v-col>
          </v-row>
          <v-row align="center" justify="space-between">
            <v-col md="1" class="py-0">
              <v-btn class="ma-1" v-show="gw_btnShowAllCol.visibled" :disabled="gw_btnShowAllCol.disabled" icon tile color="success" @click="onClickButton('btnShowAllCol')">
								<v-icon>{{gw_btnShowAllCol.value ? 'mdi-eye' : 'mdi-eye-off' }}</v-icon>
							</v-btn>
            </v-col>
            <v-col md="3" class="py-0">
              
            </v-col>
            <v-col md="8" class="py-0" align="right">
              <v-btn icon v-show="gw_btnStock.visibled" :disabled="gw_btnStock.disabled" tile color="#78909C" @click="onClickButton('btnStock')" :title="$t('btn_stock')">
                <v-icon>mdi-dropbox</v-icon>
              </v-btn>
              <v-btn icon v-show="gw_btnFreeItem.visibled" :disabled="gw_btnFreeItem.disabled" tile color="#E57373" @click="onClickButton('btnFreeItem')" :title="$t('btn_freeitem')">
                <v-icon>mdi-package-variant-closed</v-icon>
              </v-btn>
              <v-btn icon v-show="gw_btnSaveDetail.visibled" tile color="success" @click="onClickButton('btnSaveDetail')" dark>
								<v-icon>mdi-content-save</v-icon>
							</v-btn>
              <v-btn icon v-show="gw_btnDeleteDetail.visibled" tile color="error" @click="onClickButton('btnDeleteDetail')" dark>
                <v-icon>mdi-delete</v-icon>
              </v-btn>
            </v-col>
          </v-row>
          <v-row align="center" justify="space-between" class="pa-0">
            <v-col md="12"  class="py-1">
              <DxDataGrid column-resizing-mode="widget" ref="refGrdDetail"
                :allow-column-resizing="true" :column-auto-width="$vuetify.breakpoint.smAndDown" :data-source="dsGrdDetail" 
                :height="limitHeightGrdDetail" :no-data-text="$t('no_data', 'common')"
                :show-borders="true" :show-column-lines="true" :show-row-lines="true" :onCellDblClick="onCellDblClickGrdDetail"
                @init-new-row="initNewRow" @row-inserted="rowInserted" @row-updated="checkUpdated" :onCellPrepared="onCellPrepared">

                <DxColumn data-field="PK" :allow-editing="false" :visible="false" />
                <DxColumn data-field="TLG_ST_OUTGO_RETURN_M_PK" :allow-editing="false" :visible="false" />

								<DxColumn data-field="SEQ"  :caption="$t('grd2_seq')" 
                            dataType="string" :allow-editing="true" width="60" css-class="cell-align-center"/>
								<DxColumn data-field="REF_NO" :caption="$t('grd2_ref_no')" 
                            dataType="string" :allow-editing="true" width="120" css-class="cell-align-left"/>
                <DxColumn data-field="REQ_ITEM_PK" :allow-editing="false" :visible="false" />
								<DxColumn data-field="REQ_ITEM_CD" :caption="$t('grd2_req_item_cd')" :visible="gw_btnShowAllCol.value"
                            dataType="string" :allow-editing="false" width="120" css-class="cell-align-left"/>
                <DxColumn data-field="REQ_ITEM_NM" :caption="$t('grd2_req_item_nm')" :visible="gw_btnShowAllCol.value"
                            dataType="string" :allow-editing="false" width="120" css-class="cell-align-left"/>
                
                <DxColumn data-field="RETURN_ITEM_PK" :allow-editing="false" :visible="false"/>
                <DxColumn data-field="ITEM_CD" :caption="$t('grd2_item_cd')" 
                            dataType="string" :allow-editing="false" width="120" css-class="cell-align-left"/>
                <DxColumn data-field="ITEM_NM" :caption="$t('grd2_item_nm')" 
                            dataType="string" :allow-editing="false" width="150" css-class="cell-align-left"/>
                <DxColumn data-field="REQ_QTY" :caption="$t('grd2_req_qty')" :visible="gw_btnShowAllCol.value"
                            dataType="number" format="###,###,###" :allow-editing="false" width="120" css-class="cell-align-right"/>
                <DxColumn data-field="REQ_UOM" :caption="$t('grd2_req_uom')" :visible="gw_btnShowAllCol.value"
                            dataType="string" :allow-editing="false" width="60" css-class="cell-align-left"/>
                <DxColumn data-field="RETURN_QTY" :caption="$t('grd2_return_qty')" 
                            dataType="number" format="###,###,###" :allow-editing="true" width="120" css-class="cell-align-right"/>
                <DxColumn data-field="UOM" :caption="$t('grd2_uom')" :allow-editing="false" width="60" css-class="cell-align-left"/>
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
                <DxColumn data-field="TLG_IN_WHLOC_PK" :allow-editing="false" :visible="false" />
                <DxColumn data-field="WHLOC_NM" :caption="$t('grd2_whloc')" 
                            dataType="string" :allow-editing="false" width="120" css-class="cell-align-left"/>
                <DxColumn data-field="DESCRIPTION" :caption="$t('grd2_description')" 
                            dataType="string" :allow-editing="true" width="150" css-class="cell-align-left"/>

                <DxColumn data-field="TLG_ST_OUTGO_RETURN_REQ_D_PK" :allow-editing="false" :visible="false" />
                <DxColumn data-field="TLG_ST_INCOME_D_PK" :allow-editing="false" :visible="false" />
                <DxColumn data-field="TLG_SA_SALEORDER_M_PK" :allow-editing="false" :visible="false" />
                <DxColumn data-field="REF_TABLE_NAME" :allow-editing="false" :visible="false" />
                <DxColumn data-field="REF_TABLE_PK" :allow-editing="false" :visible="false" />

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
    <free-item-dialog ref="refFreeItemDialog"  @callBackData="callBackFreeItem"></free-item-dialog>
    <cost-center-dialog ref="refPLCenter" :companyPK="user.TCO_COMPANY_PK" @returnData="callBackPLCenter"></cost-center-dialog>
    <warehouse-location-dialog ref="refWHLoc" @callBackData="callBackLocation"></warehouse-location-dialog>
    <warehouse-dialog ref="refWarehouse" @callBackData="callBackWarehouse"></warehouse-dialog>
    <partner-dialog ref="refPartnerDialog" @callBackData="callBackPartner"></partner-dialog>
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
import WarehouseLocationDialog from '@/components/dialog/WarehouseLocationDialog'
import PartnerDialog from '@/components/dialog/PartnerDialog'
import FreeItemDialog from '@/components/dialog/FreeItemDialog'
import WarehouseDialog from '@/components/dialog/WarehouseDialog'
import DatePicker from '@/components/control/DatePicker';
export default {
  layout: 'default',
  middleware: 'user',

  components: { CellGridTextField, CellGridSelect, CellGridCheckbox, CellGridDatePicker, 
                ConfirmDialog, AlertDialog, CurrentStockDialog, CostCenterDialog, 
                WarehouseLocationDialog, PartnerDialog, FreeItemDialog, WarehouseDialog,'date-picker': DatePicker, },
  data: () => ({
    dataList: { lstCompany: [], lstWH: [], lstSlipType: [], lstCCY: []},

    model_Left : {v_FromDt: "", v_ToDt: "", v_Company: "", v_WH: "", v_slip_no: "", v_user_yn: true},

    modelMaster: {ACTION:"", PK: "", SLIP_NO: "", SLIP_DT: "", INPUT_DT: "", INPUT_HOUR: "00:00", REF_NO: "", CHARGER_NM: "",
                  RE_WH_PK: "0", SLIP_TYPE: "", TOTAL_AMT: 0, CCY: "", EX_RATE: 0, STATUS: "", PL_NM: "",
                  CHARGER_PK: "", PL_PK: "", DESCRIPTION: "", TCO_COMPANY_PK: "", PARTNER_NM: "", TCO_BUSPARTNER_PK: ""},
    FROM_HOUR: "", 
    TO_HOUR: "", 
    DAYS: "",
    dsGrdSearch: [],

    dsGrdDetail: [],

    visibleDetail: {REQ_ITEM_CD: false, REQ_ITEM_NM: false, REQ_QTY: false, REQ_UOM: false, UNIT_PRICE: false, ITEM_AMT: false, VAT_RATE: false, VAT_AMT: false, TOTAL_AMT: false},

    objClick: "",

    gw_btnSubmit: { disabled: false, visibled: true},
    gw_btnSave: { disabled: false, visibled: true},
    gw_btnDelete: { disabled: false, visibled: true},
    gw_btnDeleteDetail: { disabled: false, visibled: true},
    gw_btnSaveDetail: { disabled: false, visibled: true},
    gw_btnStock: { disabled: false, visibled: true},
    gw_btnFreeItem: { disabled: false, visibled: true},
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
    this.model_Left.v_FromDt = this._formatYYYYMM(today,'-')+'-01';
    this.model_Left.v_ToDt = this._CurrentDate('-');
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
    limitHeightGrdSearch() { return this.windowHeight-290 },
    limitHeightGrdDetail() { return this.windowHeight-395 + (this._hasValue(this.DAYS) ? 0 : 45)},
	},
  methods: {
    async getListCodes() {
      this.LG_LST_5040015( ["COMPANY","",this.user.PK]);
      this.LG_LST_5040015( ["CCY",this.model_Left.v_Company,this.user.PK]);
      this.LG_LST_5040015( ["SLIP_TYPE",this.model_Left.v_Company,this.user.PK]);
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
                  CHARGER_NM:this.user.USER_NAME, PL_PK: "", DESCRIPTION: "", TCO_COMPANY_PK: "",
                  RE_WH_PK: "", TOTAL_AMT: 0, CCY: "", EX_RATE: 1, STATUS: "", PARTNER_NM: "", TCO_BUSPARTNER_PK: "",
                  CHARGER_PK: this.user.THR_ABEMP_PK};


      let today = new Date();
      this.modelMaster.INPUT_HOUR = (today.getHours() <10 ? "0"+today.getHours() : today.getHours() )+":" 
                                  +(today.getMinutes()<10? "0"+today.getMinutes(): today.getMinutes());
      this.modelMaster.INPUT_DT = this._CurrentDate('-');
      this.modelMaster.SLIP_DT = this._CurrentDate('-');
      this.modelMaster.SLIP_TYPE = this.dataList.lstSlipType.length>0 ? this.dataList.lstSlipType[0].CODEKEY : "";
      this.modelMaster.CCY = this.dataList.lstCCY.length>0 ? this.dataList.lstCCY[0].CODEKEY : "";

      this.dsGrdDetail = [];
		},
    onClickButton(obj){
      switch(obj){
        case 'btnSearch':
          this.$refs.refGrdSearch.instance.deselectAll();
          this.DSO_GRD_5040015([this.model_Left.v_FromDt.replace(/-/g,''), this.model_Left.v_ToDt.replace(/-/g,''), this.model_Left.v_slip_no, this.model_Left.v_WH, 
                                this.user.THR_ABEMP_PK, this.model_Left.v_user_yn ? 'Y' : 'N', this.model_Left.v_Company, this.user.PK]);
          break;
        case 'btnAddNew':
          this.resetInputData();
          this.modelMaster.ACTION = "INSERT";
          break;
        case 'btnSave':
          this.objClick = 'btnSave';
          this.$refs.confirmDialog.showConfirm(this.$t("do_you_want_save"));
          break;
        case 'btnDelete':
          this.objClick = "btnDelete";
					this.$refs.confirmDialog.showConfirm(this.$t("do_you_want_delete"),"warning");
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
          this.$refs.confirmDialog.showConfirm(this.$t("do_you_want_delete"),"warning");
          break;
        case 'btnFreeItem':
          this.$refs.refFreeItemDialog.dialogIsShow = true;
          this.$refs.refFreeItemDialog.dsGrdSearch = [];
          this.$refs.refFreeItemDialog.dsGrdDetail = [];
          break;
        case 'btnStock':
          if(this.modelMaster.RE_WH_PK != ''){
            this.$refs.refCurrentStockDialog.dialogIsShow = true;
            this.$refs.refCurrentStockDialog.gw_Wh.value = this.modelMaster.RE_WH_PK;
            this.$refs.refCurrentStockDialog.gw_Wh.disabled = true;
            this.$refs.refCurrentStockDialog.gw_StockDate.disabled = true;
            this.$refs.refCurrentStockDialog.dsGrdSearch = [];
            this.$refs.refCurrentStockDialog.dsGrdDetail = [];
          }else{
            this.$refs.alertDialog.showAlert("error", "Error Occurs", "Please Select warehouse out first!");
          }
          
          /*this.dsGrdDetail.unshift({
            _rowstatus: 'i', PK: "", SEQ: (this.dsGrdDetail.length+1)
          })*/
          break;
        case 'btnSaveDetail':
          this.objClick = 'btnSaveDetail';
          this.$refs.confirmDialog.showConfirm(this.$t("do_you_want_save"));
          break;
        case 'btnAgreeCF':
          if(this.objClick=="btnSave"){
            if(this.modelMaster.PK == ""){
              this.modelMaster.ACTION = "INSERT";
              this.modelMaster._rowstatus = "INSERT";
						}else{
              this.modelMaster.ACTION = "UPDATE";
              this.modelMaster._rowstatus = "UPDATE";
            }
            this.DSO_LG_5040015_1('update');
          }
          else if(this.objClick == "btnDelete"){
            this.modelMaster.ACTION = "DELETE";
            this.modelMaster._rowstatus = "DELETE";
            this.DSO_LG_5040015_1('update');
          }
          else if(this.objClick=="btnSaveDetail"){
            if(this.modelMaster.PK == ""){
              this.objClick = "btnSave";
              this.onClickButton('btnAgreeCF');
            }else{
              this.DSO_LG_5040015_2();
            }
          }
          else if(this.objClick == "btnSubmit"){
            this.LG_PRO_5040015_1('update');
          }
          else if(this.objClick =="btnDeleteDetail"){
            let arrRowSelected =  this.$refs.refGrdDetail.instance.getSelectedRowsData();
            let isUpdate = false;
            for(let i = 0; i < arrRowSelected.length; i++){
              if(this._hasValue(arrRowSelected[i].PK)){
                let arrIdx = this.dsGrdDetail.findIndex(e => e.PK == arrRowSelected[i].PK);
                this.dsGrdDetail[arrIdx]._rowstatus = 'DELETE';
                isUpdate = true;
              }else{
                let arrIdx = this.dsGrdDetail.findIndex(e => e.RowID == arrRowSelected[i].RowID);
                this.dsGrdDetail.splice(arrIdx,1);
              }
            }
            if(isUpdate){
              this.DSO_LG_5040015_2();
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
        case 'PL_NM':
          this.objClick = "PL_NM";
          this.$refs.refPLCenter.dialogIsShow = true;
          break;
        case 'PARTNER':
          this.objClick = "PARTNER";
          this.$refs.refPartnerDialog.dialogIsShow = true;
          break;
        case 'RE_WH_PK':
          this.objClick = "RE_WH_PK";
          this.$refs.refWarehouse.dialogIsShow = true;
          break;
      }
    },
    onChangeField(obj){
      switch(obj){
        case 'lstCompanySearch':
          this.LG_LST_5040015( ["WAREHOUSE",this.model_Left.v_Company,this.user.PK]);
          break;
      }
    },
    onCellClickGrdSearch(_event){
      if(_event.data){
        this.modelMaster.PK = _event.data.PK;
        this.DSO_LG_5040015_1('select');
        this.DSO_LG_5040015_2('select');
      }
    },
    onCellDblClickGrdDetail(_event){
      switch(_event.column.dataField){
        case 'WHLOC_NM':
          this.$refs.refWHLoc.dialogIsShow = true;
          this.$refs.refWHLoc.gw_WarehousePK.value = this.modelMaster.RE_WH_PK;
          this.objClick = 'GrdDetail_Cell_WHLOC';
          this.cellDblClickGrdDetail = _event;
          break;
        case 'ITEM_CD':

          break;
        case 'ITEM_NM':

          break;
      }
    },
    callBackPartner(objData){
      if(objData){
        this.modelMaster.PARTNER_NM = objData.PARTNER_ID+" * "+objData.PARTNER_NAME;
        this.modelMaster.TCO_BUSPARTNER_PK = objData.PK;
      }
    },
    callBackWarehouse(objData){
      if(objData){
        switch(this.objClick){
          case 'RE_WH_PK':
            this.modelMaster.RE_WH_PK = objData.PK;
            break;
        }
      }
    },
    callBackFreeItem(objData){
      if(objData){
        objData.forEach(item => {
          let insertRow = {};
          insertRow.SEQ = (this.dsGrdDetail.length+1);
          insertRow.REF_NO = "";
          insertRow.ITEM_CD = item.ITEM_CODE;
          insertRow.ITEM_NM = item.ITEM_NAME;
          insertRow.RETURN_QTY = 0;
          insertRow.UOM = item.UOM;
          insertRow.REF_QTY = 0;
          insertRow.REF_UOM = item.REF_UOM;
          insertRow.REF_QTY_2 = 0;
          insertRow.REF_UOM_2 = item.REF_UOM_2;
          insertRow.UNIT_PRICE = 0;
          insertRow.ITEM_AMT = 0;
          insertRow.VAT_RATE = 0;
          insertRow.VAT_AMT = 0;
          insertRow.TOTAL_AMT = 0;
          insertRow.LOT_NO = "";
          insertRow.PO_NO = "";
          insertRow.WHLOC_NM = "";
          insertRow.DESCRIPTION = "";
          insertRow.TLG_ST_OUTGO_RETURN_M_PK = this.modelMaster.PK;
          insertRow.TLG_IN_WHLOC_PK = "";
          insertRow.REQ_ITEM_PK = "";
          insertRow.RETURN_ITEM_PK = item.TLG_IT_ITEM_PK;
          insertRow.REF_TABLE_NM = "";
          insertRow.REF_TABLE_PK = "";
          insertRow._rowstatus = "INSERT";
          insertRow.RowID = this.generateRowID();
          this.calculateAmt(insertRow);
          this.dsGrdDetail.unshift(insertRow);
        });
      }
    },
    callBackCurrentStock(objData){
      if(objData){
        objData.forEach(item => {
          let insertRow = {};
          insertRow.SEQ = (this.dsGrdDetail.length+1);
          insertRow.REF_NO = "";
          insertRow.ITEM_CD = item.ITEM_CODE;
          insertRow.ITEM_NM = item.ITEM_NAME;
          insertRow.RETURN_QTY = item.STOCK_QTY;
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
          insertRow.WHLOC_NM = item.LOC_NAME;
          insertRow.DESCRIPTION = "";
          insertRow.TLG_ST_OUTGO_RETURN_M_PK = this.modelMaster.PK;
          insertRow.TLG_IN_WHLOC_PK = item.TLG_IN_WHLOC_PK;
          insertRow.REQ_ITEM_PK = "";
          insertRow.RETURN_ITEM_PK = item.TLG_IT_ITEM_PK;
          insertRow.REF_TABLE_NM = "";
          insertRow.REF_TABLE_PK = "";
          insertRow._rowstatus = "INSERT";
          insertRow.RowID = this._uniqueID();
          this.calculateAmt(insertRow);
          this.dsGrdDetail.unshift(insertRow);
        });
      }
    },
    callBackPLCenter(objData){
      if(objData){
        switch(this.objClick){
          case 'PL_NM':
            this.modelMaster.PL_PK = objData.PK;
            this.modelMaster.PL_NM = objData.CODE +" * "+ objData.NAME;
            break;
        }
      }
    },
    callBackLocation(objData){
      if(objData){
        switch(this.objClick){
          case 'GrdDetail_Cell_WHLOC':
            this.$refs.refGrdDetail.instance.cellValue(this.cellDblClickGrdDetail.rowIndex,"TLG_IN_WHLOC_PK", objData.TLG_IN_WHLOC_PK);
            this.$refs.refGrdDetail.instance.cellValue(this.cellDblClickGrdDetail.rowIndex,"WHLOC_NM", objData.LOC_NAME);
            this.$refs.refGrdDetail.instance.saveEditData();
            break;
        }
      }
    },
    initNewRow(e) {
      e.data._rowstatus = "INSERT";
    },

    rowInserted(e) {
      this.dsGrdDetail.unshift(e.data);
      this.dsGrdDetail.pop();
    },

    checkUpdated(e) {
      
      if (!e.cancel) {
        if (e.data._rowstatus !== "INSERT") {
          e.data._rowstatus = "UPDATE";
        }
        this.calculateAmt(e.data);
      }
    },
    calculateAmt(item){
      var rtn_qty = Number(item.RETURN_QTY);
      var u_price = Number(item.UNIT_PRICE);

      var item_amt = rtn_qty*u_price;
      var vat_rate = this._hasValue(this.modelMaster.VAT_RATE) ? Number(this.modelMaster.VAT_RATE)/100 : 0;
      var vat_amt = item_amt * vat_rate;

      var total_amt = item_amt + vat_amt;

      item.ITEM_AMT = item_amt;
      item.VAT_AMT = vat_amt;
      item.TOTAL_AMT = total_amt;
    },
    /*NOTE: */
    async DSO_LG_5040015_2(action = 'update') {
      
      //const dataIsModified = this.dsGrdDetail.some(x => x._rowstatus !== "")
      this.$refs.refGrdDetail.instance.saveEditData();
      const dso = {
        type: 'grid',
        selpro: 'LG_SEL_5040015_2',
        updpro: 'LG_UPD_5040015_2',
        para: [ this.modelMaster.PK ],
        elname: [ '_rowstatus', 'PK', 'TLG_ST_OUTGO_RETURN_M_PK', 'SEQ', 'REF_NO', 'REQ_ITEM_PK', 'RETURN_ITEM_PK', 'REQ_QTY', 'REQ_UOM', 'RETURN_QTY', 'UOM',
                  'LOT_NO', 'PO_NO', 'UNIT_PRICE', 'ITEM_AMT', 'VAT_RATE', 'VAT_AMT', 'TOTAL_AMT', 'DESCRIPTION', 'TLG_ST_OUTGO_RETURN_REQ_D_PK', 
                  'TLG_ST_INCOME_D_PK', 'TLG_SA_SALEORDER_M_PK', 'REF_TABLE_NM', 'REF_TABLE_PK', 'TLG_IN_WHLOC_PK'],
        data: this.dsGrdDetail
      }
      this.dsGrdDetail = await this._dsoCall(dso, action, false);
      this.$refs.refGrdDetail.instance.clearSelection();
      if(action=="update"){
        this.DSO_LG_5040015_1('select');
      }
    },
    /*NOTE: */
    async DSO_LG_5040015_1(action = 'update') {
      
      //const dataIsModified = this.dsGrdDetail.some(x => x._rowstatus !== "")
      this.$refs.refGrdDetail.instance.saveEditData();
      const dso = {
        type: 'control',
        selpro: 'LG_SEL_5040015_1',
        updpro: 'LG_UPD_5040015_1',
        para: [ this.modelMaster.PK ],
        elname: [ '_rowstatus','PK','RE_WH_PK','SLIP_DT', 'REF_NO','CHARGER_PK','DESCRIPTION','TCO_BUSPARTNER_PK',
                  'PL_PK','TOTAL_AMT','CCY','EX_RATE','SLIP_TYPE', 'INPUT_DT','INPUT_HOUR','TCO_COMPANY_PK'],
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
              this.dsGrdDetail[i].TLG_ST_OUTGO_RETURN_M_PK = this.modelMaster.PK;
            }
            this.DSO_LG_5040015_2();
          }
        }
      }
    },
    onCellPrepared(e) {
      if (e.rowType == "data" && e.column.dataField == "RETURN_QTY") {
        debugger
        let colorEnableEdit = this.modelMaster.STATUS == "APPROVED" ? "" : "#E6EE9C";
        //this.$refs.refGrdDetail.instance.getCellElement(e.rowIndex,"EX_QTY").style.backgroundColor = colorEnableEdit;
        e.cellElement.style.backgroundColor = colorEnableEdit;
      }
    },
    /*NOTE: */
		async DSO_GRD_5040015(_param) {
      const dso = {
        type: 'grid',
        selpro: 'LG_SEL_5040015',
        para: _param
      }
      this.dsGrdSearch = await this._dsoCall(dso, 'select', false);
    },
    /*NOTE: */
    async LG_PRO_5040015_1(action = 'update') {
      const dso = {
        type: 'process',
        updpro: 'LG_PRO_5040015_1',
        para: [this.modelMaster.PK],
      }
      let row = await this._dsoCall(dso, action, false);
      if (row) {
        this.showNotification("success", "Information", this.$t('success'));
        this.DSO_LG_5040015_1('select');
      }
    },
    /*NOTE: */
		async LG_LST_5040015(_param) {
			const dso = {
        type: 'list',
        selpro: 'LG_LST_5040015',
        para: _param
			}
			switch(_param[0]){
        case "COMPANY":
          this.dataList.lstCompany = await this._dsoCall(dso, 'select', false);
          this.dataList.lstCompany.unshift({CODEKEY: "", CODEDESC: "All"});
          this.model_Left.v_Company = "";
          this.onChangeField('lstCompanySearch');
        break;
        case "WAREHOUSE":
          this.dataList.lstWH = await this._dsoCall(dso, 'select', false);
          this.dataList.lstWH.unshift({CODEKEY: "", CODEDESC: "All"});
          this.model_Left.v_WH = "";
          this.modelMaster.RE_WH_PK = "";
          break;
        case 'SLIP_TYPE':
          this.dataList.lstSlipType = await this._dsoCall(dso, 'select', false);
          this.dataList.lstSlipType.unshift({CODEKEY: "", CODEDESC: ""});
          this.modelMaster.SLIP_TYPE = "";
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
