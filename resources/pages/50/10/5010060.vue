<template>
  <v-container fluid class="px-0 pt-0" v-resize="onResize" >
    <v-row>
      <v-col :md="isShowLeft ? 5 :0" v-show="isShowLeft" class="pa-1">
        <v-card  class="pa-2 py-0" outlined tile>
          <v-row align="center" justify="space-between" no-gutters >
            <v-col md="12" class="px-1 py-2" align="center">
              <b style="color: red" bold>{{$t('goods_return_exchange_request')}}</b>
						</v-col>
          </v-row>
          <v-row align="center" justify="space-between" no-gutters >
            <v-col md="4" class="px-1 py-2">
              <v-select id="lstCompanySearch" v-model="modelReq.v_Company" :label="$t('company')" :items="dataList.lstCompany" item-value="CODEKEY" item-text="CODEDESC" 
                        @change="onChangeField('lstCompanyReqSearch')" placeholder=" " dense cache-items hide-details />
						</v-col>
            <v-col md="6" class="px-1 py-0">
              <v-row align="center" justify="space-between" no-gutters >
                <v-col md="6" class="px-1 py-2">
                  <date-picker :inputValue="modelReq.v_FromDt" :label="$t('from_date')" @returnValue="modelReq.v_FromDt = $event"></date-picker>
                </v-col>
                <v-col md="6" class="px-1 py-2">
                  <date-picker :inputValue="modelReq.v_ToDt" :label="$t('from_date')" @returnValue="modelReq.v_ToDt = $event"></date-picker>
                </v-col>
              </v-row>
            </v-col>
            <v-col md="2" class="px-1 py-2">
              <v-checkbox dense hide-details class="ma-0" :color="currentTheme" :label="$t('cust_yn')" v-model="modelReq.v_cust_yn" @change="onChangeField('CUST_YN')"/>
            </v-col>
          </v-row>
          <v-row align="center" justify="space-between" no-gutters >
            <v-col md="4" class="px-1 py-2">
              <v-select v-model="modelReq.v_WH" :label="$t('warehouse')" :items="dataList.lstWH" item-value="CODEKEY" item-text="CODEDESC" 
                      placeholder=" "  dense hide-details />
						</v-col>
            <v-col md="4" class="px-1 py-2">
              <v-text-field :label="$t('slip_no_search')" v-model="modelReq.v_slip_no" placeholder=" " clearable dense hide-details  />
						</v-col>
            <v-col md="4" class="px-1 py-2" align="right">
              <v-btn icon tile dark :color="currentTheme"  @click="onClickButton('btnSearchReq')">
                <v-icon>mdi-magnify</v-icon>
              </v-btn>
              <v-btn icon tile dark color="warning"  @click="onClickButton('btnSelectReq')" :title="$t('btn_select')">
                <v-icon>mdi-hand-pointing-right</v-icon>
              </v-btn>
						</v-col>
          </v-row>
          <v-row align="center" justify="space-between"  no-gutters>
            <v-col md="12" class="pa-1">
              <DxDataGrid column-resizing-mode="widget" ref="refGrdReq"
                :allow-column-resizing="true" :column-auto-width="$vuetify.breakpoint.smAndDown" :data-source="dsGrdReq" 
                :height="limitHeightGrdReq" :no-data-text="$t('no_data', 'common')"
                :show-borders="true" :show-column-lines="true" :show-row-lines="true" :onCellDblClick="onCellDblClickGrdReq" :onRowPrepared="onRowPrepared">

                <DxColumn data-field="PK" :allow-editing="false" :visible="false" />
                <DxColumn data-field="TLG_GD_RETURN_EX_D_REQ_PK" :allow-editing="false" :visible="false" />

								<DxColumn data-field="STATUS"  :caption="$t('grdreq_status')" 
                            dataType="string" :allow-editing="false" width="60" css-class="cell-align-center"/>
								<DxColumn data-field="SLIP_NO" :caption="$t('grdreq_slipno')" 
                            dataType="string" :allow-editing="false" width="120" css-class="cell-align-left"/>

                <DxColumn data-field="EX_DATE" :caption="$t('grdreq_exdate')" 
                            data-type="date" format="yyyy-MM-dd"  :allow-editing="false" width="90" css-class="cell-align-center"/>
                <DxColumn data-field="CUST_PK" :allow-editing="false" :visible="false" />
                <DxColumn data-field="PARTNER_NM" :caption="$t('grdreq_partner')" 
                            dataType="string" :allow-editing="false" width="120" css-class="cell-align-left"/>
                <DxColumn data-field="IN_ITEM_PK" :allow-editing="false" :visible="false" />
								<DxColumn data-field="ITEM_CODE" :caption="$t('grdreq_itemcd')"
                            dataType="string" :allow-editing="false" width="120" css-class="cell-align-left"/>
                <DxColumn data-field="ITEM_NAME" :caption="$t('grdreq_itemnm')" 
                            dataType="string" :allow-editing="false" width="120" css-class="cell-align-left"/>

                <DxColumn data-field="IN_QTY" :caption="$t('grdreq_rtn_qty')" 
                            dataType="number" format="###,###,###" :allow-editing="false" width="100" css-class="cell-align-right"/>
                <DxColumn data-field="IN_TOTAL_AMOUNT" :caption="$t('grdreq_rtn_ttl_amt')" 
                            dataType="number" format="###,###,###" :allow-editing="false" width="120" css-class="cell-align-right"/>
                <DxColumn data-field="RTN_TYPE" :caption="$t('grdreq_rtn_type')" 
                              dataType="string" :allow-editing="false" width="120" css-class="cell-align-left" >
                  <DxLookup display-expr="CODEDESC" value-expr="CODEKEY" :data-source="dataList.lstRtnType" />
                </DxColumn>
                <DxColumn data-field="REF_NO" :visible="false"
                            dataType="string" :allow-editing="false" width="120" css-class="cell-align-left"/>
                <DxColumn data-field="TLG_SA_SALEORDER_D_PK" :allow-editing="false" :visible="false" />
                <DxColumn data-field="IN_GD_OUTGO_D_PK" :allow-editing="false" :visible="false" />
                <DxColumn data-field="UOM"  :visible="false"
                            dataType="string" :allow-editing="false" width="120" css-class="cell-align-left"/>
                <DxColumn data-field="IN_UNIT_PRICE"  :visible="false"
                            dataType="number" format="###,###,###" :allow-editing="false" width="120" css-class="cell-align-right"/>
                <DxColumn data-field="IN_ITEM_AMOUNT"  :visible="false"
                            dataType="number" format="###,###,###" :allow-editing="false" width="120" css-class="cell-align-right"/>
                <DxColumn data-field="IN_VAT_RATE" :visible="false"
                            dataType="number" format="###,###,###" :allow-editing="false" width="120" css-class="cell-align-right"/>
                <DxColumn data-field="IN_VAT_AMOUNT" :visible="false"
                            dataType="number" format="###,###,###" :allow-editing="false" width="120" css-class="cell-align-right"/>
                <DxColumn data-field="IN_TOTAL_AMOUNT" :visible="false"
                            dataType="number" format="###,###,###" :allow-editing="false" width="120" css-class="cell-align-right"/>
                <DxColumn data-field="IN_LOT_NO"  :visible="false"
                            dataType="string" :allow-editing="false" width="120" css-class="cell-align-left"/>
                <DxColumn data-field="IN_PO_NO" :visible="false"
                            dataType="string" :allow-editing="false" width="120" css-class="cell-align-left"/>
                <DxColumn data-field="IN_GRADE" :visible="false"
                            dataType="string" :allow-editing="false" width="120" css-class="cell-align-left"/>
                <DxColumn data-field="IN_SALEORDER_M_PK" :allow-editing="false" :visible="false" />

                <DxColumn data-field="IN_DISCOUNT_RATE_1"  :visible="false"
                            dataType="number" format="###,###,###" :allow-editing="false" width="120" css-class="cell-align-right"/>
                <DxColumn data-field="IN_DISCOUNT_RATE_2"  :visible="false"
                            dataType="number" format="###,###,###" :allow-editing="false" width="120" css-class="cell-align-right"/>
                <DxColumn data-field="IN_DISCOUNT_RATE_3"  :visible="false"
                            dataType="number" format="###,###,###" :allow-editing="false" width="120" css-class="cell-align-right"/>
                <DxColumn data-field="IN_DISCOUNT_RATE_4"  :visible="false"
                            dataType="number" format="###,###,###" :allow-editing="false" width="120" css-class="cell-align-right"/>
                <DxColumn data-field="IN_DISCOUNT_AMT_1"  :visible="false"
                            dataType="number" format="###,###,###" :allow-editing="false" width="120" css-class="cell-align-right"/>
                <DxColumn data-field="IN_DISCOUNT_AMT_2"  :visible="false"
                            dataType="number" format="###,###,###" :allow-editing="false" width="120" css-class="cell-align-right"/>
                <DxColumn data-field="IN_DISCOUNT_AMT_3"  :visible="false"
                            dataType="number" format="###,###,###" :allow-editing="false" width="120" css-class="cell-align-right"/>
                <DxColumn data-field="IN_DISCOUNT_AMT_4"  :visible="false"
                            dataType="number" format="###,###,###" :allow-editing="false" width="120" css-class="cell-align-right"/>
                <DxColumn data-field="IN_DISCOUNT_AMT_TT"  :visible="false"
                            dataType="number" format="###,###,###" :allow-editing="false" width="120" css-class="cell-align-right"/>
                <DxColumn data-field="IN_REMARK" :caption="$t('grdreq_in_remark')" 
                            dataType="string" :allow-editing="false" width="120" css-class="cell-align-left"/>
                <DxColumn data-field="IN_WHLOC_PK" :allow-editing="false" :visible="false" />
                <DxColumn data-field="LOC_NAME" :visible="false"
                            dataType="string" :allow-editing="false" width="120" css-class="cell-align-left"/>

								<DxEditing mode="cell" :allow-updating="true" startEditAction="dblClick" />
								<DxSelection mode="multiple" show-check-boxes-mode="none" />
                <DxPaging :enabled="false"/>
							</DxDataGrid>
            </v-col>
          </v-row>
        </v-card>
      </v-col>
      <v-col :md="isShowLeft ? 7: 12" class="pa-1">
        <v-card  class="pa-2 py-0" outlined tile>
          <v-row  align="center" justify="space-between" no-gutters >
            <v-col md="1" class="pa-1" align="left">
              <v-btn class="ma-1" icon tile color="success" @click="isShowLeft = !isShowLeft" v-show="!isPopup">
                <v-icon>{{ isShowLeft ? 'mdi-menu-left' : 'mdi-menu-right'}} </v-icon>
              </v-btn>
            </v-col>
            <v-col md="3" class="px-1 py-2">
              <v-text-field :label="$t('slip_no')" v-model="modelMaster.SLIP_NO" placeholder=" " readonly dense hide-details  />
            </v-col>
            <v-col md="2" class="px-1 py-2">
              <date-picker :inputValue="modelMaster.EX_DATE" :label="$t('from_date')" @returnValue="modelMaster.EX_DATE = $event" placeholder=" "></date-picker>
						</v-col>
            <v-col class="px-1 py-2" md="2" align="center">
              <b style="color:red; " >{{$t(modelMaster.STATUS)}}</b>
            </v-col>
            <v-col md="4" class="px-1 py-2" align="right">
							<v-btn icon v-show="!isPopup" tile color="success" :disabled="gw_btnSave.disabled" @click="onClickButton('btnAddNew')" dark>
                <v-icon>mdi-plus-thick</v-icon>
							</v-btn>
							<v-btn icon v-show="!isPopup" tile color="success" :disabled="gw_btnSave.disabled" @click="onClickButton('btnSave')" :title="$t('btn_save')">
								<v-icon>mdi-content-save</v-icon>
							</v-btn>
							<v-btn icon v-show="!isPopup" tile color="error" :disabled="gw_btnDelete.disabled" @click="onClickButton('btnDelete')" :title="$t('btn_del')">
                <v-icon>mdi-delete</v-icon>
              </v-btn>
              <v-btn icon v-show="!isPopup" tile color="#29B6F6" :disabled="gw_btnSubmit.disabled" @click="onClickButton('btnSubmit')" :title="$t('btn_submit')" >
                <v-icon>mdi-check</v-icon>
              </v-btn>
              <v-btn icon tile color="success" @click="onClickButton('btnPrint')" :title="$t('btn_excel')" v-show="false">
                <v-icon>mdi-file-excel</v-icon>
              </v-btn>
						</v-col>
          </v-row>
          <v-row  align="center" justify="space-between" no-gutters >
            <v-col md="6" class="px-1 py-2">
              <v-text-field v-model="modelMaster.REF_NO" :label="$t('ref_no')" placeholder=" " clearable dense hide-details  />
            </v-col>
            <v-col md="3" class="px-1 py-2">
              <v-select v-model="modelMaster.SLIP_TYPE" :label="$t('slip_type')" item-value="CODEKEY" item-text="CODEDESC" :items="dataList.lstSlipType" 
                          placeholder=" " readonly dense cache-items hide-details />
            </v-col>
            <v-col md="3" class="px-1 py-2">
              <v-text-field v-model="modelMaster.FULL_NAME" :label="$t('full_name')" placeholder=" " readonly clearable dense hide-details  />
            </v-col>
          </v-row>
          <v-row  align="center" justify="space-between" no-gutters >
             <v-col md="6" class="pa-0">
              <v-row align="center" justify="space-between" no-gutters>
                <v-col md="1" class="px-1 py-2" align="right">
                  <v-btn icon tile color="success" @click="onClickLabel('PARTNER')" dark>
                    <v-icon>mdi-information-outline</v-icon>
                  </v-btn>
                </v-col>
                <v-col md="11" class="px-1 py-2" align="left">
                  <v-text-field v-model="modelMaster.PARTNER_NM" :label="$t('partner')" @dblclick="onClickLabel('PARTNER')" placeholder=" " 
                      readonly clearable dense hide-details  />
                </v-col>
              </v-row>
            </v-col>
            <v-col md="6" class="pa-0">
              <v-row align="center" justify="space-between" no-gutters>
                <v-col md="1" class="px-1 py-2" align="right">
                  <v-btn icon tile color="success" @click="onClickLabel('OUT_PL')" dark>
                    <v-icon>mdi-information-outline</v-icon>
                  </v-btn>
                </v-col>
                <v-col md="11" class="px-1 py-2" align="left">
                  <v-text-field v-model="modelMaster.OUT_PL" :label="$t('out_pl')" @dblclick="onClickLabel('OUT_PL')" placeholder=" " 
                      readonly clearable dense hide-details  />
                </v-col>
              </v-row>
            </v-col>
          </v-row>
          <v-row  align="center" justify="space-between" no-gutters >
            <v-col md="6" class="pa-0">
              <v-row align="center" justify="space-between" no-gutters>
                <v-col md="1" class="px-1 py-2" align="right">
                  <v-btn icon tile color="success" @click="onClickLabel('OUT_WH_PK')" dark>
                    <v-icon>mdi-information-outline</v-icon>
                  </v-btn>
                </v-col>
                <v-col md="11" class="px-1 py-2" align="left">
                  <v-select v-model="modelMaster.OUT_WH_PK" :label="$t('warehouse')" item-value="CODEKEY" item-text="CODEDESC" :items="dataList.lstWH" 
                        @dblclick="onClickLabel('OUT_WH_PK')" placeholder=" " dense hide-details />
                </v-col>
              </v-row>
            </v-col>
            <v-col md="2" class="px-1 py-2">
              <v-text-field :label="$t('in_total_amount')" v-model="modelMaster.IN_TOTAL_AMOUNT" type="number" placeholder=" " clearable dense hide-details  />
            </v-col>
            <v-col md="2" class="px-1 py-2">
              <v-select v-model="modelMaster.CCY" :label="$t('ccy_ex_rate')" item-value="CODEKEY" item-text="CODEDESC" :items="dataList.lstCCY" 
                            placeholder=" " dense cache-items hide-details />
            </v-col>
            <v-col md="2" class="px-1 py-2">
              <v-text-field :label="$t('ex_rate')" v-model="modelMaster.EX_RATE" type="number" placeholder=" " clearable dense hide-details  />
            </v-col>
          </v-row>
          <v-row  align="center" justify="space-between" no-gutters >
            <v-col md="12" class="px-1 py-2">
              <v-textarea v-model="modelMaster.DESCRIPTION" :label="$t('description')" rows="1" placeholder=" " clearable dense hide-details  />
            </v-col>
          </v-row>
          <v-row align="center" justify="space-between"  no-gutters>
            <v-col md="1" class="px-1 py-0">
              <v-btn class="ma-0" v-show="gw_btnShowAllCol.visibled" :disabled="gw_btnShowAllCol.disabled" icon tile color="success" @click="onClickButton('btnShowAllCol')">
								<v-icon>{{ gw_btnShowAllCol.value ? 'mdi-eye' : 'mdi-eye-off' }} </v-icon>
							</v-btn>
            </v-col>
            <v-col md="2" class="px-1 py-0">
              
            </v-col>
            <v-col md="3" class="px-1 py-0">
              
            </v-col>
            <v-col md="6" class="px-1 py-0" align="right">
              <v-btn icon v-show="!isPopup" tile color="success" @click="onClickButton('btnSaveDetail')" :title="$t('btn_save')">
								<v-icon>mdi-content-save</v-icon>
							</v-btn>
              <v-btn icon v-show="!isPopup" tile color="error" @click="onClickButton('btnDeleteDetail')" :title="$t('btn_del')">
                <v-icon>mdi-delete</v-icon>
              </v-btn>
            </v-col>
          </v-row>
          <v-row align="center" justify="space-between"  no-gutters>
            <v-col md="12" class="py-1">
              <DxDataGrid column-resizing-mode="widget" ref="refGrdDetail"
                :allow-column-resizing="true" :column-auto-width="$vuetify.breakpoint.smAndDown" :data-source="dsGrdDetail" 
                :height="limitHeightGrdDetail" :no-data-text="$t('no_data', 'common')"
                :show-borders="true" :show-column-lines="true" :show-row-lines="true" :onCellDblClick="onCellDblClickGrdDetail"
                @init-new-row="initNewRow" @row-inserted="rowInserted" @row-updated="checkUpdated" :onCellPrepared="onCellPrepared">

                <DxColumn data-field="PK" :allow-editing="false" :visible="false" />
                <DxColumn data-field="TLG_GD_RETURN_EX_M_PK" :allow-editing="false" :visible="false" />

								<DxColumn data-field="SEQ"  :caption="$t('grd2_seq')" 
                            dataType="string" :allow-editing="true" width="60" css-class="cell-align-center"/>
								<DxColumn data-field="REF_NO" :caption="$t('grd2_ref_no')" 
                            dataType="string" :allow-editing="true" width="120" css-class="cell-align-left"/>
                <DxColumn data-field="IN_GD_OUTGO_D_PK" :allow-editing="false" :visible="false" />

                <DxColumn :caption="$t('grd2_return')">
                  <DxColumn data-field="IN_ITEM_PK" :allow-editing="false" :visible="false" />
                  <DxColumn data-field="IN_ITEM_CD" :caption="$t('grd2_in_item_code')"
                              dataType="string" :allow-editing="false" width="100" css-class="cell-align-left"/>
                  <DxColumn data-field="IN_ITEM_NM" :caption="$t('grd2_in_item_name')" 
                              dataType="string" :allow-editing="false" width="150" css-class="cell-align-left"/>
                  <DxColumn data-field="IN_UOM" :caption="$t('grd2_in_uom')"
                              dataType="string" :allow-editing="false" width="60" css-class="cell-align-center"/>
                  <DxColumn data-field="IN_LOT_NO" :caption="$t('grd2_in_lot_no')" :visible="gw_btnShowAllCol.value"
                              dataType="string" :allow-editing="false" width="100" css-class="cell-align-left"/>
                  <DxColumn data-field="IN_PO_NO" :caption="$t('grd2_in_po_no')" :visible="gw_btnShowAllCol.value"
                              dataType="string" :allow-editing="false" width="100" css-class="cell-align-left"/>
                  <DxColumn data-field="IN_SALEORDER_M_PK" :allow-editing="false" :visible="false"/>
                  <DxColumn data-field="IN_GRADE" :caption="$t('grd2_in_grade')" :visible="gw_btnShowAllCol.value"
                              dataType="string" :allow-editing="false" width="80" css-class="cell-align-left"/>

                  <DxColumn data-field="IN_QTY" :caption="$t('grd2_return_qty')" 
                              dataType="number" format="###,###,###" :allow-editing="true" width="100" css-class="cell-align-right"/>
                  <DxColumn data-field="IN_UNIT_PRICE" :caption="$t('grd2_in_u_price')" :visible="gw_btnShowAllCol.value"
                              dataType="number" format="###,###,###.##" :allow-editing="false" width="100" css-class="cell-align-right"/>
                  <DxColumn data-field="IN_ITEM_AMOUNT" :caption="$t('grd2_in_item_amt')" :visible="gw_btnShowAllCol.value"
                              dataType="number" format="###,###,###.##" :allow-editing="false" width="100" css-class="cell-align-right"/>
                  <DxColumn data-field="IN_DISCOUNT_RATE_1" :caption="$t('grd2_in_dc_rate_1')" :visible="gw_btnShowAllCol.value"
                              dataType="number" format="###,###,###.##" :allow-editing="false" width="70" css-class="cell-align-right"/>
                  <DxColumn data-field="IN_DISCOUNT_AMT_1" :caption="$t('grd2_in_dc_amt_1')" :visible="gw_btnShowAllCol.value"
                              dataType="number" format="###,###,###.##" :allow-editing="false" width="80" css-class="cell-align-right"/>
                  <DxColumn data-field="IN_DISCOUNT_RATE_2" :caption="$t('grd2_in_dc_rate_2')" :visible="gw_btnShowAllCol.value"
                              dataType="number" format="###,###,###.##" :allow-editing="false" width="70" css-class="cell-align-right"/>
                  <DxColumn data-field="IN_DISCOUNT_AMT_2" :caption="$t('grd2_in_dc_amt_2')" :visible="gw_btnShowAllCol.value"
                              dataType="number" format="###,###,###.##" :allow-editing="false" width="80" css-class="cell-align-right"/>
                  <DxColumn data-field="IN_DISCOUNT_RATE_3" :caption="$t('grd2_in_dc_rate_3')" :visible="gw_btnShowAllCol.value"
                              dataType="number" format="###,###,###.##" :allow-editing="false" width="70" css-class="cell-align-right"/>
                  <DxColumn data-field="IN_DISCOUNT_AMT_3" :caption="$t('grd2_in_dc_amt_3')" :visible="gw_btnShowAllCol.value"
                              dataType="number" format="###,###,###.##" :allow-editing="false" width="80" css-class="cell-align-right"/>
                  <DxColumn data-field="IN_DISCOUNT_RATE_4" :caption="$t('grd2_in_dc_rate_4')" :visible="gw_btnShowAllCol.value"
                              dataType="number" format="###,###,###.##" :allow-editing="false" width="70" css-class="cell-align-right"/>
                  <DxColumn data-field="IN_DISCOUNT_AMT_4" :caption="$t('grd2_in_dc_amt_4')" :visible="gw_btnShowAllCol.value"
                              dataType="number" format="###,###,###.##" :allow-editing="false" width="80" css-class="cell-align-right"/>
                  <DxColumn data-field="IN_DISCOUNT_AMT_TT" :caption="$t('grd2_dc_amt_tt')" :visible="gw_btnShowAllCol.value"
                              dataType="number" format="###,###,###.##" :allow-editing="false" width="100" css-class="cell-align-right"/>
                  <DxColumn data-field="IN_VAT_RATE" :caption="$t('grd2_in_vat_rate')" :visible="gw_btnShowAllCol.value"
                              dataType="number" format="###,###,###.##" :allow-editing="false" width="100" css-class="cell-align-right"/>
                  <DxColumn data-field="IN_VAT_AMOUNT" :caption="$t('grd2_in_vat_amt')" :visible="gw_btnShowAllCol.value"
                              dataType="number" format="###,###,###.##" :allow-editing="false" width="100" css-class="cell-align-right"/>
                  <DxColumn data-field="IN_TOTAL_AMOUNT" :caption="$t('grd2_in_ttl_amt')" :visible="gw_btnShowAllCol.value"
                              dataType="number" format="###,###,###.##" :allow-editing="false" width="100" css-class="cell-align-right"/>
                  <DxColumn data-field="IN_DATE" :caption="$t('grd1_in_date')" 
                              data-type="date" format="yyyy-MM-dd"  :allow-editing="false" width="100" css-class="cell-align-center"/>
                  <DxColumn data-field="IN_RTN_TYPE" :caption="$t('grd2_in_rtn_type')" 
                              dataType="string" :allow-editing="false" width="100" css-class="cell-align-left" >
                    <DxLookup display-expr="CODEDESC" value-expr="CODEKEY" :data-source="dataList.lstRtnType" />
                  </DxColumn>
                  <DxColumn data-field="IN_LOC_NM" :caption="$t('grd2_in_location')" 
                              dataType="string" :allow-editing="false" width="120" css-class="cell-align-left"/>
                  <DxColumn data-field="IN_WHLOC_PK" :allow-editing="false" :visible="false" />
                  <DxColumn data-field="IN_REMARK" :caption="$t('grd2_in_remark')" 
                              dataType="string" :allow-editing="false" width="150" css-class="cell-align-left"/>
                </DxColumn>
                <DxColumn :caption="$t('grd2_stock_out')">
                  <DxColumn data-field="OUT_ITEM_PK" :allow-editing="false" :visible="false" />
                  <DxColumn data-field="OUT_ITEM_CD" :caption="$t('grd2_out_item_code')"
                              dataType="string" :allow-editing="false" width="100" css-class="cell-align-left"/>
                  <DxColumn data-field="OUT_ITEM_NM" :caption="$t('grd2_out_item_name')"
                              dataType="string" :allow-editing="false" width="150" css-class="cell-align-left"/>
                  <DxColumn data-field="OUT_UOM" :caption="$t('grd2_out_uom')"
                              dataType="string" :allow-editing="false" width="60" css-class="cell-align-left"/>
                  <DxColumn data-field="OUT_LOT_NO" :caption="$t('grd2_out_lot_no')" :visible="gw_btnShowAllCol.value"
                              dataType="string" :allow-editing="false" width="100" css-class="cell-align-left"/>
                  <DxColumn data-field="OUT_PO_NO" :caption="$t('grd2_out_po_no')" :visible="gw_btnShowAllCol.value"
                              dataType="string" :allow-editing="false" width="100" css-class="cell-align-left"/>
                  <DxColumn data-field="OUT_SALEORDER_M_PK" :allow-editing="false" :visible="false"/>
                  <DxColumn data-field="OUT_GRADE" :caption="$t('grd2_out_grade')" :visible="gw_btnShowAllCol.value"
                              dataType="string" :allow-editing="false" width="80" css-class="cell-align-left"/>
                  <DxColumn data-field="OUT_QTY" :caption="$t('grd2_out_qty')" 
                              dataType="number" format="###,###,###" :allow-editing="true" width="100" css-class="cell-align-right"/>
                  <DxColumn data-field="OUT_UNIT_PRICE" :caption="$t('grd2_out_u_price')" :visible="gw_btnShowAllCol.value"
                              dataType="number" format="###,###,###.##" :allow-editing="false" width="100" css-class="cell-align-right"/>
                  <DxColumn data-field="OUT_ITEM_AMOUNT" :caption="$t('grd2_out_item_amt')" :visible="gw_btnShowAllCol.value"
                              dataType="number" format="###,###,###.##" :allow-editing="false" width="100" css-class="cell-align-right"/>
                  <DxColumn data-field="OUT_DISCOUNT_RATE_1" :caption="$t('grd2_out_dc_rate_1')" :visible="gw_btnShowAllCol.value"
                              dataType="number" format="###,###,###.##" :allow-editing="false" width="70" css-class="cell-align-right"/>
                  <DxColumn data-field="OUT_DISCOUNT_AMT_1" :caption="$t('grd2_out_dc_amt_1')" :visible="gw_btnShowAllCol.value"
                              dataType="number" format="###,###,###.##" :allow-editing="false" width="80" css-class="cell-align-right"/>
                  <DxColumn data-field="OUT_DISCOUNT_RATE_2" :caption="$t('grd2_out_dc_rate_2')" :visible="gw_btnShowAllCol.value"
                              dataType="number" format="###,###,###.##" :allow-editing="false" width="70" css-class="cell-align-right"/>
                  <DxColumn data-field="OUT_DISCOUNT_AMT_2" :caption="$t('grd2_out_dc_amt_2')" :visible="gw_btnShowAllCol.value"
                              dataType="number" format="###,###,###.##" :allow-editing="false" width="80" css-class="cell-align-right"/>
                  <DxColumn data-field="OUT_DISCOUNT_RATE_3" :caption="$t('grd2_out_dc_rate_3')" :visible="gw_btnShowAllCol.value"
                              dataType="number" format="###,###,###.##" :allow-editing="false" width="70" css-class="cell-align-right"/>
                  <DxColumn data-field="OUT_DISCOUNT_AMT_3" :caption="$t('grd2_out_dc_amt_3')" :visible="gw_btnShowAllCol.value"
                              dataType="number" format="###,###,###.##" :allow-editing="false" width="80" css-class="cell-align-right"/>
                  <DxColumn data-field="OUT_DISCOUNT_RATE_4" :caption="$t('grd2_out_dc_rate_4')" :visible="gw_btnShowAllCol.value"
                              dataType="number" format="###,###,###.##" :allow-editing="false" width="70" css-class="cell-align-right"/>
                  <DxColumn data-field="OUT_DISCOUNT_AMT_4" :caption="$t('grd2_out_dc_amt_4')" :visible="gw_btnShowAllCol.value"
                              dataType="number" format="###,###,###.##" :allow-editing="false" width="80" css-class="cell-align-right"/>
                  <DxColumn data-field="OUT_DISCOUNT_AMT_TT" :caption="$t('grd2_out_dc_amt_tt')" :visible="gw_btnShowAllCol.value"
                              dataType="number" format="###,###,###.##" :allow-editing="false" width="100" css-class="cell-align-right"/>
                  <DxColumn data-field="OUT_VAT_RATE" :caption="$t('grd2_out_vat_rate')" :visible="gw_btnShowAllCol.value"
                              dataType="number" format="###,###,###.##" :allow-editing="false" width="100" css-class="cell-align-right"/>
                  <DxColumn data-field="OUT_VAT_AMOUNT" :caption="$t('grd2_out_vat_amt')" :visible="gw_btnShowAllCol.value"
                              dataType="number" format="###,###,###.##" :allow-editing="false" width="100" css-class="cell-align-right"/>
                  <DxColumn data-field="OUT_TOTAL_AMOUNT" :caption="$t('grd2_out_ttl_amt')" :visible="gw_btnShowAllCol.value"
                              dataType="number" format="###,###,###.##" :allow-editing="false" width="100" css-class="cell-align-right"/>

                  <DxColumn data-field="OUT_LOC_NM" :caption="$t('grd2_out_location')" 
                              dataType="string" :allow-editing="false" width="150" css-class="cell-align-left"/>
                  <DxColumn data-field="OUT_WHLOC_PK" :allow-editing="false" :visible="false" />
                </DxColumn>
                <DxColumn data-field="TLG_SA_SALEORDER_D_PK" :allow-editing="false" :visible="false" />
                <DxColumn data-field="REF_TABLE_NM" :allow-editing="false" :visible="false" />
                <DxColumn data-field="REF_TABLE_PK" :allow-editing="false" :visible="false" />

								<DxEditing mode="cell" :allow-updating="true" startEditAction="dblClick" />
								<DxSelection mode="multiple" show-check-boxes-mode="none" />
                <DxPaging :enabled="false"/>
                <DxKeyboardNavigation :edit-on-key-press="true" />
							</DxDataGrid>
            </v-col>
          </v-row>
          <v-row align="center" justify="space-between"  no-gutters v-show="!isPopup">
            <v-col md="2" class="px-1 py-2">
              <v-select id="lstCompanySearch" v-model="modelSearch.v_Company" :label="$t('company')" :items="dataList.lstCompany" item-value="CODEKEY" item-text="CODEDESC" 
                      placeholder=" "  @change="onChangeField('lstCompanySearch')" dense cache-items hide-details />
            </v-col>
            <v-col md="3" class="px-1 py-0">
              <v-row align="center" justify="space-between"  no-gutters>
                <v-col md="6" class="px-1 py-2">
                  <date-picker :inputValue="modelSearch.v_FromDt" :label="$t('from_date')" @returnValue="modelSearch.v_FromDt = $event"></date-picker>
                </v-col>
                <v-col md="6" class="px-1 py-2">
                  <date-picker :inputValue="modelSearch.v_ToDt" :label="$t('from_date')" @returnValue="modelSearch.v_ToDt = $event"></date-picker>
                </v-col>
              </v-row>
              
            </v-col>
            <v-col md="2" class="px-1 py-2">
              <v-select v-model="modelSearch.v_WH" :label="$t('warehouse')" :items="dataList.lstWH" item-value="CODEKEY" item-text="CODEDESC" 
                      placeholder=" "  dense hide-details />
            </v-col>
            <v-col md="2" class="px-1 py-2">
              <v-text-field :label="$t('slip_no_search')" v-model="modelSearch.v_slip_no" placeholder=" " clearable dense hide-details  />
            </v-col>
            <v-col md="2" class="px-1 py-2">
              <v-checkbox dense hide-details class="ma-0" :color="currentTheme" :label="$t('user_yn')" v-model="modelSearch.v_user_yn" />
            </v-col>
            <v-col md="1" class="px-1 py-2" align="right">
              <v-btn icon tile dark :color="currentTheme"  @click="onClickButton('btnSearch')">
                <v-icon>mdi-magnify</v-icon>
              </v-btn>
            </v-col>
          </v-row>
          <v-row align="center" justify="space-between" no-gutters v-show="!isPopup">
            <v-col md="12" class="py-1">
              <DxDataGrid column-resizing-mode="widget" ref="refGrdSearch" 
                :allow-column-resizing="true" :cache-enabled="false" :column-auto-width="$vuetify.breakpoint.smAndDown" :data-source="dsGrdSearch" 
                :height="limitHeightGrdSearch" :no-data-text="$t('no_data', 'common')"
                :show-borders="true" :show-column-lines="true" :show-row-lines="true" @cell-click="onCellClickGrdSearch" >

                <DxColumn data-field="PK" :visible="false"
                            dataType="number" :allow-editing="false" css-class="cell-align-right"/>
								<DxColumn data-field="STATUS" :caption="$t('grd1_status')" 
                            dataType="string" :allow-editing="false" width="15%" css-class="cell-align-center"/>
								<DxColumn data-field="SLIP_NO" :caption="$t('grd1_slip_no')" 
                            dataType="string" :allow-editing="false" width="15%" css-class="cell-align-left"/>
								<DxColumn data-field="EX_DATE" :caption="$t('grd1_date')" 
                            data-type="date" format="yyyy-MM-dd"  :allow-editing="false" width="15%" css-class="cell-align-center"/>
                <DxColumn data-field="OUT_WH_NM" :caption="$t('grd1_rtnwh')" 
                            dataType="string" :allow-editing="false" width="25%" css-class="cell-align-left"/>
                <DxColumn data-field="PARTNER_NM" :caption="$t('grd1_partner')" 
                            dataType="string" :allow-editing="false" width="30%" css-class="cell-align-left"/>
								<DxSelection mode="single" show-check-boxes-mode="none" />
                <DxPaging :enabled="false"/>
							</DxDataGrid>
            </v-col>
          </v-row>
        </v-card>
      </v-col>
    </v-row>
    <warehouse-location-dialog ref="refWHLoc" @callBackData="callBackLocation"></warehouse-location-dialog>
    <warehouse-dialog ref="refWarehouse" @callBackData="callBackWarehouse"></warehouse-dialog>
    <partner-dialog ref="refPartnerDialog" @callBackData="callBackPartner"></partner-dialog>
    <logistic-code-dialog ref="refLogisticCode"  @callBackData="callBackLogisticCode"></logistic-code-dialog>
    <confirm-dialog ref="confirmDialog" @onConfirm="onClickButton('btnAgreeCF')"></confirm-dialog>
		<alert-dialog ref="alertDialog"></alert-dialog>
    <stock-detail-dialog ref="refStockDetail"  @callBackData="callBackStockDetail" />
  </v-container>
</template>

<script>
import CellGridTextField from '@/components/table/CellGridTextField'
import CellGridSelect from '@/components/table/CellGridSelect'
import CellGridCheckbox from '@/components/table/CellGridCheckbox'
import CellGridDatePicker from '@/components/table/CellGridDatePicker'
import ConfirmDialog from '@/components/dialog/ConfirmDialog'
import AlertDialog from '@/components/dialog/AlertDialog'
import WarehouseDialog from '@/components/dialog/WarehouseDialog'
import WarehouseLocationDialog from '@/components/dialog/WarehouseLocationDialog'
import PartnerDialog from '@/components/dialog/PartnerDialog'
import LogisticCodeDialog from '@/components/dialog/LogisticCodeDialog'
import DatePicker from '@/components/control/DatePicker';
import StockDetailDialog from '@/components/part/50/10/5010060_stock'
export default {
  layout: 'default',
  middleware: 'user',

  components: { CellGridTextField, CellGridSelect, CellGridCheckbox, CellGridDatePicker, 
                ConfirmDialog, AlertDialog, LogisticCodeDialog, WarehouseDialog,
                WarehouseLocationDialog, PartnerDialog,
                'date-picker': DatePicker, 'stock-detail-dialog': StockDetailDialog},
  data: () => ({
    dataList: { lstCompany: [], lstWH: [], lstSlipType: [], lstCCY: [], lstRtnType: [], lstSlipTypeDeli: [], lstTransTypeDeli: []},

    modelReq : {v_FromDt: "", v_ToDt: "", v_Company: "", v_WH: "", v_item: "", v_slip_no: "", v_cust_yn: true},
    modelSearch : {v_FromDt: "", v_ToDt: "", v_Company: "", v_WH: "", v_item: "", v_slip_no: "", v_user_yn: true},

    modelMaster: {ACTION:"", PK: "", SLIP_NO: "", EX_DATE: "", REF_NO: "", FULL_NAME: "", INPUT_DATE: "", INPUT_HOUR: "",
                  OUT_WH_PK: 335, SLIP_TYPE: "47", IN_TOTAL_AMOUNT: 0, CCY: "", EX_RATE: 1, STATUS: "", 
                  CHARGER_PK: "", DESCRIPTION: "", TCO_COMPANY_PK: "", PARTNER_NM: "", CUST_PK: "", OUT_PL: "", OUT_PL_PK: ""},

    dsGrdSearch: [],

    dsGrdDetail: [],
    dsGrdReq: [],
    

    visibleDetail: {REQ_ITEM_CD: false, REQ_ITEM_NM: false, REQ_QTY: false, REQ_UOM: false, UNIT_PRICE: false, ITEM_AMT: false, VAT_RATE: false, VAT_AMT: false, IN_TOTAL_AMOUNT: false},

    objClick: "",

    isShowGDDialog: false,
    isShowLeft: true,
    isPopup: false,

    gw_btnSubmit: { disabled: false, visibled: true},
    gw_btnSave: { disabled: false, visibled: true},
    gw_btnDelete: { disabled: false, visibled: true},
    gw_btnDeleteDetail: { disabled: false, visibled: true},
    gw_btnSaveDetail: { disabled: false, visibled: true},
    gw_btnShowAllCol: {disabled: false, visibled: true, value: false},
    cellDblClickGrdDetail: {},
  }),
  created() {
		/*TODO: */

  },
  watch: {
    "modelMaster.CUST_PK"(val){
      this.$refs.refGrdReq.instance.refresh();
    }
  },
  mounted(){
    /*TODO: */
    let today = new Date();
    this.modelReq.v_FromDt = this._formatYYYYMM(today,'-')+'-01';
    this.modelReq.v_ToDt = this._CurrentDate('-');
    this.modelSearch.v_FromDt = this._formatYYYYMM(today,'-')+'-01';
    this.modelSearch.v_ToDt = this._CurrentDate('-');
    this.modelMaster.CHARGER_PK = this.user.THR_ABEMP_PK;
    this.modelMaster.FULL_NAME = this.user.USER_NAME;
    this.modelMaster.EX_DATE = this._CurrentDate('-');
    this.modelMaster.TCO_COMPANY_PK = this.user.TCO_COMPANY_PK;
    
    this.LG_LST_5010060( ["COMPANY","",this.user.PK]);
    this.LG_LST_5010060( ["CCY",this.modelSearch.v_Company,this.user.PK]);
    this.LG_LST_5010060( ["SLIP_TYPE",this.modelSearch.v_Company,this.user.PK]);
    this.LG_LST_5010060( ["RTN_TYPE",this.modelSearch.v_Company,this.user.PK]);

  },
  computed: {
    user() { return this.$store.getters["auth/user"] },
    limitHeightGrdSearch() { return (this.windowHeight-450)*0.4 },
    limitHeightGrdDetail() { return (this.windowHeight-450)*0.6 },
    limitHeightGrdReq() { return this.windowHeight-240 },
	},
  methods: {
    resetInputData(){
      this.modelMaster= {ACTION: "", PK: "", SLIP_NO: "", EX_DATE: "", REF_NO: "", 
                  FULL_NAME:this.user.USER_NAME, PL_PK: "", DESCRIPTION: "", TCO_COMPANY_PK: "",
                  OUT_WH_PK: 335, IN_TOTAL_AMOUNT: 0, CCY: "", EX_RATE: 1, STATUS: "", PARTNER_NM: "", CUST_PK: "",
                  CHARGER_PK: this.user.THR_ABEMP_PK};


      let today = new Date();
      this.modelMaster.EX_DATE = this._CurrentDate('-');
      this.modelMaster.SLIP_TYPE = this.dataList.lstSlipType.length>0 ? this.dataList.lstSlipType[0].CODEKEY : "";
      this.modelMaster.CCY = this.dataList.lstCCY.length>0 ? this.dataList.lstCCY[0].CODEKEY : "";
      this.modelMaster.TCO_COMPANY_PK = this.user.TCO_COMPANY_PK;
      this.dsGrdDetail = [];
		},
    onClickButton(obj){
      switch(obj){
        case 'btnSearchReq':
          this.$refs.refGrdReq.instance.deselectAll();
          this.DSO_GRD_5010060_1('select');
          break;
        case 'btnSearch':
          this.$refs.refGrdSearch.instance.deselectAll();
          this.DSO_GRD_5010060_2('select');
          break;
        case 'btnAddNew':
          this.resetInputData();
          break;
        case 'btnSave':
          if(this.onSaveValidate()){
            this.objClick = 'btnSave';
            this.$refs.confirmDialog.showConfirm(this.$t("do_you_want_save"));
          }
          break;
        case 'btnDelete':
          this.objClick = "btnDelete";
					this.$refs.confirmDialog.showConfirm(this.$t("do_you_want_delete"),"warning");
          break;
        case 'btnSubmit':
          if(this._hasValue(this.modelMaster.PK)){
            this.objClick = "btnSubmit";
            this.$refs.confirmDialog.showConfirm(this.$t("do_you_want_submit"));
          }
          break;
        case 'btnPrint':
          this.objClick = 'btnPrint';
          break;
        case 'btnDeleteDetail':
          this.objClick = 'btnDeleteDetail';
          this.$refs.confirmDialog.showConfirm(this.$t("do_you_want_delete"),"warning");
          break;
        case 'btnSaveDetail':
          if(this.onSaveValidate()){
            this.objClick = 'btnSaveDetail';
            this.$refs.confirmDialog.showConfirm(this.$t("do_you_want_save"));
          }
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
            this.DSO_LG_5010060_3();
          }
          else if(this.objClick == "btnDelete"){
            this.modelMaster.ACTION = "DELETE";
            this.modelMaster._rowstatus = "DELETE";
            this.DSO_LG_5010060_3();
          }
          else if(this.objClick=="btnSaveDetail"){
            if(this.modelMaster.PK == ""){
              this.objClick = "btnSave";
              this.onClickButton('btnAgreeCF');
            }else{
              this.DSO_LG_5010060_4();
            }
          }
          else if(this.objClick == "btnSubmit"){
            this.LG_PRO_5010060_1('update');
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
              this.DSO_LG_5010060_4();
            }
          }
          break;
          case 'btnShowAllCol':
              this.gw_btnShowAllCol.value = !this.gw_btnShowAllCol.value;
            break;
          case 'btnSelectReq':
            let arrRowSelected =  [...this.$refs.refGrdReq.instance.getSelectedRowsData()];
            for(let i = 0; i < arrRowSelected.length; i++){
              this.getReqDetail(arrRowSelected[i]);
            }
            break;
      }
    },
    onClickLabel(obj){
      switch(obj){
        case 'PARTNER':
          if(this.dsGrdDetail.length>0){
             this.showNotification("warning", "Information", this.$t('msg_please_delete_detail_first_can_not_modify'));
            return;
          }
          this.objClick = "PARTNER";
          this.$refs.refPartnerDialog.dialogIsShow = true;
          break;
        case 'RTN_TYPE':
          this.objClick = "RTN_TYPE";
          this.$refs.refLogisticCode.dialogIsShow = true;
          this.$refs.refLogisticCode.gw_GroupCode.value= "LGSA7010";
          break;
        case 'SLIP_TYPE':
          this.objClick = "SLIP_TYPE";
          this.$refs.refLogisticCode.dialogIsShow = true;
          this.$refs.refLogisticCode.gw_GroupCode.value= "LGIN0308";
          break;
        case 'OUT_WH_PK':
          this.$refs.refWarehouse.dialogIsShow = true;
          this.objClick = 'OUT_WH_PK';
        break;
      }
    },
    onChangeField(obj){
      switch(obj){
        case 'lstCompanySearch':
          this.LG_LST_5010060( ["WAREHOUSE",this.modelSearch.v_Company,this.user.PK]);
          break;
        case 'CUST_YN':
          this.$refs.refGrdReq.instance.refresh();
          break;
      }
    },
    onCellClickGrdSearch(_event){
      if(_event.data){
        this.modelMaster.PK = _event.data.PK;
        this.DSO_LG_5010060_3('select');
        this.DSO_LG_5010060_4('select');
      }
    },
    onCellDblClickGrdDetail(_event){
      switch(_event.column.dataField){
        case 'OUT_LOC_NM':
          this.$refs.refWHLoc.dialogIsShow = true;
          this.$refs.refWHLoc.gw_WarehousePK.value = this.modelMaster.OUT_WH_PK;
          this.objClick = 'GrdDetail_Cell_WHLOC';
          this.cellDblClickGrdDetail = _event;
          break;
        case 'OUT_ITEM_CD':
        case 'OUT_ITEM_NM':
          this.$refs.refStockDetail.dataList.lstWH = this.dataList.lstWH;
          this.$refs.refStockDetail.modelSearch.WH_PK = this.modelMaster.OUT_WH_PK;
          this.$refs.refStockDetail.isDisabled.WH_PK = true;
          this.$refs.refStockDetail.dialogIsShow = true;
          this.cellDblClickGrdDetail = _event;
        break;
      }
    },
    onCellDblClickGrdReq(_event){
      this.getReqDetail(_event.data);
    },
    getReqDetail(item){
      if(this.modelMaster.CUST_PK != item.CUST_PK && this._hasValue(this.modelMaster.CUST_PK)){
        this.showNotification("warning", "Information", this.$t('msg_please_select_goods_return_exchange_request_same_customer'));
        return;
      }
      var inQty = this.getBalance("TLG_GD_RETURN_EX_REQ_D", item.TLG_GD_RETURN_EX_D_REQ_PK, Number(item.IN_QTY));
      if(inQty>0){

        if(!this._hasValue(this.modelMaster.CUST_PK)){
          this.modelMaster.CUST_PK = item.CUST_PK;
          this.modelMaster.PARTNER_NM = item.PARTNER_NM;
        }

        let insertRow = {};
        insertRow.PK = "";
        insertRow.TLG_GD_RETURN_EX_M_PK = this.modelMaster.PK;
        insertRow.SEQ = (this.dsGrdDetail.length+1);
        insertRow.REF_NO = item.REF_NO;
        insertRow.TLG_SA_SALEORDER_D_PK = item.TLG_SA_SALEORDER_D_PK;
        insertRow.IN_GD_OUTGO_D_PK = item.IN_GD_OUTGO_D_PK;
        insertRow.IN_ITEM_PK = item.IN_ITEM_PK;
        insertRow.IN_ITEM_CD = item.ITEM_CODE;
        insertRow.IN_ITEM_NM = item.ITEM_NAME;
        insertRow.IN_UOM = item.UOM;
        insertRow.IN_LOT_NO = item.IN_LOT_NO;
        insertRow.IN_PO_NO = item.IN_PO_NO;
        insertRow.IN_SALEORDER_M_PK = item.IN_SALEORDER_M_PK;
        insertRow.IN_GRADE = item.IN_GRADE;
        insertRow.IN_QTY = inQty;
        insertRow.IN_UNIT_PRICE = item.IN_UNIT_PRICE;
        insertRow.IN_ITEM_AMOUNT = item.IN_ITEM_AMOUNT;
        insertRow.IN_DISCOUNT_RATE_1 = item.IN_DISCOUNT_RATE_1;
        insertRow.IN_DISCOUNT_AMT_1 = item.IN_DISCOUNT_AMT_1;
        insertRow.IN_DISCOUNT_RATE_2 = item.IN_DISCOUNT_RATE_2;
        insertRow.IN_DISCOUNT_AMT_2 = item.IN_DISCOUNT_AMT_2;
        insertRow.IN_DISCOUNT_RATE_3 = item.IN_DISCOUNT_RATE_3;
        insertRow.IN_DISCOUNT_AMT_3 = item.IN_DISCOUNT_AMT_3;
        insertRow.IN_DISCOUNT_RATE_4 = item.IN_DISCOUNT_RATE_4;
        insertRow.IN_DISCOUNT_AMT_4 = item.IN_DISCOUNT_AMT_4;
        
        insertRow.IN_DISCOUNT_AMT_TT = item.IN_DISCOUNT_AMT_TT;
        insertRow.IN_VAT_RATE = item.IN_VAT_RATE
        insertRow.IN_VAT_AMOUNT = item.IN_VAT_AMOUNT;
        insertRow.IN_TOTAL_AMOUNT = item.IN_TOTAL_AMOUNT;
        insertRow.IN_DATE = item.EX_DATE;
        insertRow.IN_RTN_TYPE = item.RTN_TYPE;
        insertRow.IN_LOC_NM = item.LOC_NAME;
        insertRow.IN_WHLOC_PK = item.IN_WHLOC_PK;
        insertRow.REF_TABLE_NM = "TLG_GD_RETURN_EX_REQ_D";
        insertRow.REF_TABLE_PK = item.TLG_GD_RETURN_EX_D_REQ_PK;
        insertRow.OUT_DISCOUNT_RATE_1 = item.IN_DISCOUNT_RATE_1;
        insertRow.OUT_DISCOUNT_RATE_2 = item.IN_DISCOUNT_RATE_2;
        insertRow.OUT_DISCOUNT_RATE_3 = item.IN_DISCOUNT_RATE_3;
        insertRow.OUT_DISCOUNT_RATE_4 = item.IN_DISCOUNT_RATE_4;
        insertRow._rowstatus = "INSERT";
        insertRow.RowID = this._uniqueID();
        this.calculateAmtDetail('IN', insertRow);
        this.dsGrdDetail.unshift(insertRow);
        this.$refs.refGrdDetail.instance.saveEditData();
      }else{
        this.showNotification("warning", "Information", this.$t('msg_total_return_qty_greater_not_than_g_retrn_exchange_request'));
        return;
      }
    },
    getBalance(objRefTableName, objRefTablePK, objReqQty){
      const dsItem = this.dsGrdDetail.filter(x => x.REF_TABLE_NM == objRefTableName && x.REF_TABLE_PK == objRefTablePK);
      var totalInqty = objReqQty;
      for(var i = 0; i < dsItem.length; i++){
        totalInqty -= dsItem[0].IN_QTY
      }
      return totalInqty<0 ? 0 : totalInqty;
    },
    onSaveValidate(){
      if(!this._hasValue(this.modelMaster.OUT_WH_PK)){
        this.showNotification("warning", "Information", this.$t('msg_please_input_warehouse_out'));
        return false;
      }else if(!this._hasValue(this.modelMaster.CUST_PK)){
        this.showNotification("warning", "Information", this.$t('msg_please_input_customer'));
        return false;
      }
      for(var i = 0; i < this.dsGrdDetail.length; i++){
        if(!this._hasValue(this.dsGrdDetail[i].OUT_ITEM_PK)){
          this.showNotification("warning", "Information", this.$t('msg_please_input_item_out_at_position')+" "+this.dsGrdDetail[i].SEQ);
          return false;
        }
      }
      return true;
    },
    callBackStockDetail(objData){
      if(objData){
        let rowIDX = this.cellDblClickGrdDetail.rowIndex;
        this.$refs.refGrdDetail.instance.cellValue(rowIDX,"OUT_ITEM_PK", objData.TLG_IT_ITEM_PK);
        this.$refs.refGrdDetail.instance.cellValue(rowIDX,"OUT_ITEM_CD", objData.ITEM_CODE);
        this.$refs.refGrdDetail.instance.cellValue(rowIDX,"OUT_ITEM_NM", objData.ITEM_NAME);
        this.$refs.refGrdDetail.instance.cellValue(rowIDX,"OUT_UOM", objData.UOM);
        this.$refs.refGrdDetail.instance.cellValue(rowIDX,"OUT_QTY", objData.STOCK_QTY);
        /*this.$refs.refGrdDetail.instance.cellValue(rowIDX,"OUT_LOT_NO", objData.LOT_NO);
        this.$refs.refGrdDetail.instance.cellValue(rowIDX,"OUT_PO_NO", objData.PO_NO);
        this.$refs.refGrdDetail.instance.cellValue(rowIDX,"OUT_GRADE", objData.GRADE);
        this.$refs.refGrdDetail.instance.cellValue(rowIDX,"OUT_SALEORDER_M_PK", objData.TLG_SA_SALEORDER_M_PK);*/
        this.$refs.refGrdDetail.instance.saveEditData();
      }
    },
    callBackPartner(objData){
      if(objData){
        this.modelMaster.PARTNER_NM = objData.PARTNER_ID+" * "+objData.PARTNER_NAME;
        this.modelMaster.CUST_PK = objData.PK;
      }
    },
    callBackWarehouse(objData){
      if(objData){
        switch(this.objClick){
          case 'OUT_WH_PK':
            this.modelMaster.OUT_WH_PK = objData.PK;
            break;
          case 'GrdDetail_Cell_RTN_WH':
            this.$refs.refGrdDetail.instance.cellValue(this.cellDblClickGrdDetail.rowIndex,"OUT_WH_PK", objData.PK);
            this.$refs.refGrdDetail.instance.cellValue(this.cellDblClickGrdDetail.rowIndex,"RTN_WH", (objData.WH_ID+" - "+objData.WH_NAME));
            this.$refs.refGrdDetail.instance.saveEditData();
            break;
        }
      }
    },
    callBackLogisticCode(objData){
      
    },
    callBackLocation(objData){
      if(objData){
        switch(this.objClick){
          case 'GrdDetail_Cell_WHLOC':
            this.$refs.refGrdDetail.instance.cellValue(this.cellDblClickGrdDetail.rowIndex,"OUT_WHLOC_PK", objData.TLG_IN_WHLOC_PK);
            this.$refs.refGrdDetail.instance.cellValue(this.cellDblClickGrdDetail.rowIndex,"OUT_LOC_NM", objData.LOC_NAME);
            this.$refs.refGrdDetail.instance.saveEditData();
            break;
        }
      }
    },
    initNewRow(e) {
      e.data._rowstatus = "INSERT";
      debugger
    },

    rowInserted(e) {
      this.dsGrdDetail.unshift(e.data);
      this.dsGrdDetail.pop();
      debugger
    },

    checkUpdated(e) {
      
      if (!e.cancel) {
        if (e.data._rowstatus !== "INSERT") {
          e.data._rowstatus = "UPDATE";
        }

        this.calculateAmtDetail('IN',e.data);
        this.calculateAmtDetail('OUT',e.data);
      }
      
    },
    calculateAmtDetail(typeStock, item){
      switch(typeStock){
        case 'IN':
          var qty = Number(item.IN_QTY);
          var uprice = Number(item.IN_UNIT_PRICE);
          var vatRate = Number(item.IN_VAT_RATE)/100;
          var dcRate_1 = Number(item.IN_DISCOUNT_RATE_1)/100;
          var dcRate_2 = Number(item.IN_DISCOUNT_RATE_2)/100;
          var dcRate_3 = Number(item.IN_DISCOUNT_RATE_3)/100;
          var dcRate_4 = Number(item.IN_DISCOUNT_RATE_4)/100;
          var itemAmt = qty * uprice;
          var dcTotalAmt = 0;
          var dcAmt_1 = Number((itemAmt * dcRate_1).toFixed(0));
          dcTotalAmt += dcAmt_1;
          var dcAmt_2 = Number(((itemAmt - dcTotalAmt)*dcRate_2).toFixed(0));
          dcTotalAmt += dcAmt_2;
          var dcAmt_3 = Number(((itemAmt - dcTotalAmt)*dcRate_3).toFixed(0));
          dcTotalAmt += dcAmt_3;
          var dcAmt_4 = Number(((itemAmt - dcTotalAmt)*dcRate_4).toFixed(0));
          dcTotalAmt += dcAmt_4;

          var vatAmt = Number((itemAmt * vatRate).toFixed(0));
          var totalAmt = itemAmt + vatAmt - dcTotalAmt;

          item.IN_ITEM_AMOUNT = itemAmt;
          item.IN_DISCOUNT_AMT_1 = dcAmt_1;
          item.IN_DISCOUNT_AMT_2 = dcAmt_2;
          item.IN_DISCOUNT_AMT_3 = dcAmt_3;
          item.IN_DISCOUNT_AMT_4 = dcAmt_4;
          item.IN_DISCOUNT_AMT_TT = dcTotalAmt;
          item.IN_VAT_AMOUNT = vatAmt;
          item.IN_TOTAL_AMOUNT = totalAmt;


          break;
        case 'OUT':
          var qty = Number(item.OUT_QTY);
          var uprice = Number(item.OUT_UNIT_PRICE);
          var vatRate = Number(item.OUT_VAT_RATE)/100;
          var dcRate_1 = Number(item.OUT_DISCOUNT_RATE_1)/100;
          var dcRate_2 = Number(item.OUT_DISCOUNT_RATE_2)/100;
          var dcRate_3 = Number(item.OUT_DISCOUNT_RATE_3)/100;
          var dcRate_4 = Number(item.OUT_DISCOUNT_RATE_4)/100;
          var itemAmt = qty * uprice;
          var dcTotalAmt = 0;
          var dcAmt_1 = Number((itemAmt * dcRate_1).toFixed(0));
          dcTotalAmt += dcAmt_1;
          var dcAmt_2 = Number(((itemAmt - dcTotalAmt)*dcRate_2).toFixed(0));
          dcTotalAmt += dcAmt_2;
          var dcAmt_3 = Number(((itemAmt - dcTotalAmt)*dcRate_3).toFixed(0));
          dcTotalAmt += dcAmt_3;
          var dcAmt_4 = Number(((itemAmt - dcTotalAmt)*dcRate_4).toFixed(0));
          dcTotalAmt += dcAmt_4;

          var vatAmt = Number((itemAmt * vatRate).toFixed(0));
          var totalAmt = itemAmt + vatAmt - dcTotalAmt;

          item.OUT_ITEM_AMOUNT = itemAmt;
          item.OUT_DISCOUNT_AMT_1 = dcAmt_1;
          item.OUT_DISCOUNT_AMT_2 = dcAmt_2;
          item.OUT_DISCOUNT_AMT_3 = dcAmt_3;
          item.OUT_DISCOUNT_AMT_4 = dcAmt_4;
          item.OUT_DISCOUNT_AMT_TT = dcTotalAmt;
          item.OUT_VAT_AMOUNT = vatAmt;
          item.OUT_TOTAL_AMOUNT = totalAmt;

          break;
      }
    },
    onCellPrepared(e) {
      if (e.rowType == "data" && (e.column.dataField == "IN_QTY" || e.column.dataField == "OUT_QTY")) {
        let colorEnableEdit = this.modelMaster.STATUS == "APPROVED" ? "" : "#E6EE9C";
        //this.$refs.refGrdDetail.instance.getCellElement(e.rowIndex,"EX_QTY").style.backgroundColor = colorEnableEdit;
        e.cellElement.style.backgroundColor = colorEnableEdit;
      }
    },
    onRowPrepared(e) {
      if (e.rowType == "data") {
        if(e.data.CUST_PK != this.modelMaster.CUST_PK && this._hasValue(this.modelMaster.CUST_PK)){
          e.rowElement.style.color = "#F44336";
          if(this.modelReq.v_cust_yn){
            e.rowElement.style.display = "none";
          }
        }else{
          e.rowElement.style.color = "";
          e.rowElement.style.display = "";
        }
        
      }
    },
    /*NOTE: */
		async DSO_GRD_5010060_1(action = 'update') {
      const dso = {
        type: 'grid',
        selpro: 'LG_SEL_5010060_1',
        para: [this.modelReq.v_FromDt, this.modelReq.v_ToDt, this.modelReq.v_Company, this.modelReq.v_WH, this.modelReq.v_slip_no, this.user.PK]
      }
      this.dsGrdReq = await this._dsoCall(dso, 'select', false);
    },
    /*NOTE: */
		async DSO_GRD_5010060_2(action = 'update') {
      const dso = {
        type: 'grid',
        selpro: 'LG_SEL_5010060_2',
        para: [this.modelSearch.v_FromDt, this.modelSearch.v_ToDt, this.modelSearch.v_Company, this.modelSearch.v_WH, this.modelReq.modelSearch,
              this.user.THR_ABEMP_PK, this.modelSearch.v_user_yn ? "Y" : "N", this.user.PK]
      }
      const result = await this._dsoCall(dso, 'select', false);
      if(result){
        this.dsGrdSearch = result;
      }
    },
    async DSO_LG_5010060_3(action= 'update'){
      const dso = {
        type: "control",
        selpro: "LG_SEL_5010060_3",
        updpro: "LG_UPD_5010060_3",
        para: [this.modelMaster.PK],
        elname: ["_rowstatus", "PK", "EX_DATE", "REF_NO",  "CHARGER_PK", "CUST_PK", "OUT_WH_PK", "OUT_PL_PK", 
                  "IN_TOTAL_AMOUNT", "DESCRIPTION", "CCY", "EX_RATE",  "SLIP_TYPE", "INPUT_DATE", "INPUT_HOUR", "TCO_COMPANY_PK"],
        data: this.modelMaster
      };
      let row = await this._dsoCall(dso, action, false);
      
      if (row) {
        if(this.modelMaster._rowstatus == "DELETE"){
          this.resetInputData();
        }else{
            this.modelMaster = {...row};
            if(action == 'update'){
              for(let i = 0; i < this.dsGrdDetail.length; i++){
                this.dsGrdDetail[i].TLG_GD_RETURN_EX_M_PK = this.modelMaster.PK;
              }
            this.DSO_LG_5010060_4();
          }
        }
      }
    },
    async DSO_LG_5010060_4(action = 'update') {
      const dso = {
        type: 'grid',
        selpro: 'LG_SEL_5010060_4',
        updpro: 'LG_UPD_5010060_4',
        para: [this.modelMaster.PK],
        elname: [ '_rowstatus', 'PK', 'TLG_GD_RETURN_EX_M_PK', 'SEQ', 'REF_NO', 'IN_GD_OUTGO_D_PK', 'IN_ITEM_PK', 'IN_ITEM_CD', 'IN_LOT_NO', 
                  'IN_PO_NO', 'IN_SALEORDER_M_PK', 'IN_GRADE', 'IN_QTY', 'IN_UNIT_PRICE', 'IN_ITEM_AMOUNT', 'IN_DISCOUNT_RATE_1', 'IN_DISCOUNT_AMT_1', 
                  'IN_DISCOUNT_RATE_2', 'IN_DISCOUNT_AMT_2', 'IN_DISCOUNT_RATE_3', 'IN_DISCOUNT_AMT_3', 'IN_DISCOUNT_RATE_4', 'IN_DISCOUNT_AMT_4', 'IN_DISCOUNT_AMT_TT',
                  'IN_VAT_RATE', 'IN_VAT_AMOUNT', 'IN_TOTAL_AMOUNT', 'IN_DATE', 'IN_RTN_TYPE', 'IN_WHLOC_PK', 'IN_REMARK', 'OUT_ITEM_PK', 'OUT_ITEM_CD',
                  'OUT_LOT_NO', 'OUT_PO_NO', 'OUT_SALEORDER_M_PK', 'OUT_GRADE', 'OUT_QTY', 'OUT_UNIT_PRICE', 'OUT_ITEM_AMOUNT', 'OUT_DISCOUNT_RATE_1', 'OUT_DISCOUNT_AMT_1',
                  'OUT_DISCOUNT_RATE_2', 'OUT_DISCOUNT_AMT_2', 'OUT_DISCOUNT_RATE_3', 'OUT_DISCOUNT_AMT_3', 'OUT_DISCOUNT_RATE_4', 'OUT_DISCOUNT_AMT_4', 'OUT_DISCOUNT_AMT_TT',
                  'OUT_VAT_RATE', 'OUT_VAT_AMOUNT', 'OUT_TOTAL_AMOUNT', 'OUT_WHLOC_PK', 'TLG_SA_SALEORDER_D_PK', 'REF_TABLE_NM', 'REF_TABLE_PK'],
        data: this.dsGrdDetail
      }
      const result = await this._dsoCall(dso, action, false);
      if(result){
        this.dsGrdDetail = result;
      }
    },
    /*NOTE: */
		async LG_LST_5010060(_param) {
			const dso = {
        type: 'list',
        selpro: 'LG_LST_5010060',
        para: _param
			}
			switch(_param[0]){
        case "COMPANY":
          this.dataList.lstCompany = await this._dsoCall(dso, 'select', false);
          this.modelSearch.v_Company = this.dataList.lstCompany.length > 0 ? this.dataList.lstCompany[0].CODEKEY : "";
          this.modelReq.v_Company = this.dataList.lstCompany.length > 0 ? this.dataList.lstCompany[0].CODEKEY : "";
          this.onChangeField('lstCompanySearch');
        break;
        case "RTN_TYPE":
          this.dataList.lstRtnType = await this._dsoCall(dso, 'select', false);
          break;
        case "WAREHOUSE":
          this.dataList.lstWH = await this._dsoCall(dso, 'select', false);
          this.dataList.lstWH.unshift({CODEKEY: "", CODEDESC: "All"});
          this.modelSearch.v_WH = "";
          this.modelMaster.OUT_WH_PK = 335;
          break;
        case 'SLIP_TYPE':
          this.dataList.lstSlipType = await this._dsoCall(dso, 'select', false);
          this.dataList.lstSlipType.unshift({CODEKEY: "", CODEDESC: ""});
          this.modelMaster.SLIP_TYPE = "47";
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
     async LG_PRO_5010060_1(action = 'update') {
      const dso = {
        type: 'process',
        updpro: 'LG_PRO_5010060_1',
        para: [this.modelMaster.PK],
      }
      let row = await this._dsoCall(dso, action, false);
      if (row) {
        this.showNotification("success", "Information", this.$t('success'));
        this.DSO_LG_5010060_3('select');
        this.DSO_LG_5010060_4('select');
      }
    },
  }
}
</script>
