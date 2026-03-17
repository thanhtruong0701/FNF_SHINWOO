<template>
  <v-container fluid class="pa-0" v-resize="onResize" >
    <v-row>
      <v-col :md="isShowLeft ? 5 :0" v-show="isShowLeft" class="pa-1">
        <v-card  class="pa-2 py-0" outlined tile>
          <v-row align="center" justify="space-between" no-gutters >
            <v-col md="12" class="px-1 py-2" align="center">
              <b style="color: red" bold>{{$t('return_qc_request')}}</b>
						</v-col>
          </v-row>
          <v-row align="center" justify="space-between" no-gutters >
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
            <v-col md="6" class="px-1 py-2">
              <v-text-field :label="$t('partner_search')" v-model="modelReq.v_partner_name" placeholder=" " clearable dense hide-details  />
            </v-col>
          </v-row>

          <v-row align="center" justify="space-between" no-gutters >
            <v-col md="6" class="px-1 py-0">
              <v-text-field :label="$t('item')" v-model="modelReq.v_item" placeholder=" " clearable dense hide-details  />
            </v-col>
            <v-col md="6" class="px-1 py-2">
              <v-text-field :label="$t('slip_no')" v-model="modelReq.v_slip_no" placeholder=" " clearable dense hide-details  />
            </v-col>
          </v-row>

          <v-row align="center" justify="space-between" no-gutters >
            <v-col md="4" class="px-1 py-2">
               <v-text-field :label="$t('po_no')" v-model="modelReq.v_po_no" placeholder=" " clearable dense hide-details  />
						</v-col>
            <v-col md="4" class="px-1 py-2">
              <v-text-field :label="$t('lot_no')" v-model="modelReq.v_lot_no" placeholder=" " clearable dense hide-details  />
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

                <DxColumn data-field="TLG_INSPECTION_REQ_D_PK" :allow-editing="false" :visible="false" />
                <DxColumn data-field="SLIP_NO"  :caption="$t('grdreq_slip_no')" 
                            dataType="string" :allow-editing="false" width="60" css-class="cell-align-center"/>
                <DxColumn data-field="INSPECTION_REQ_DT"  :caption="$t('grdreq_slip_date')" 
                            dataType="string" :allow-editing="false" width="60" css-class="cell-align-center"/>  
                <DxColumn data-field="TCO_BUSPARTNER_PK" :allow-editing="false" :visible="false" />
                <DxColumn data-field="PARTNER_NAME"  :caption="$t('grdreq_partner_name')" 
                            dataType="string" :allow-editing="false" width="60" css-class="cell-align-center"/>
                <DxColumn data-field="WH_PK" :allow-editing="false" :visible="false" />
                <DxColumn data-field="WH_NAME"  :caption="$t('grdreq_wh_name')" :visible="false"
                            dataType="string" :allow-editing="false" width="60" css-class="cell-align-center"/>
                 <DxColumn data-field="TLG_IT_ITEM_PK" :allow-editing="false" :visible="false" />
                <DxColumn data-field="ITEM_CODE"  :caption="$t('grdreq_item_code')" 
                            dataType="string" :allow-editing="false" width="60" css-class="cell-align-center"/>
                <DxColumn data-field="ITEM_NAME"  :caption="$t('grdreq_item_name')" 
                dataType="string" :allow-editing="false" width="60" css-class="cell-align-center"/>
                <DxColumn data-field="LOT_NO"  :caption="$t('grdreq_lot_no')" :visible="false" 
                            dataType="string" :allow-editing="false" width="60" css-class="cell-align-center"/>
                <DxColumn data-field="PO_NO"  :caption="$t('grdreq_po_no')" :visible="false" 
                dataType="string" :allow-editing="false" width="60" css-class="cell-align-center"/>
								<DxColumn data-field="REQ_QTY"  :caption="$t('grdreq_req_qty')" :visible="false"
                            dataType="string" :allow-editing="false" width="60" css-class="cell-align-center"/>
								<DxColumn data-field="UOM_REQ" :caption="$t('grdreq_uom_req')" :visible="false" 
                            dataType="string" :allow-editing="false" width="120" css-class="cell-align-left"/>
                <DxColumn data-field="RTN_QTY"  :caption="$t('grdreq_return_qty')" 
                            dataType="string" :allow-editing="false" width="60" css-class="cell-align-center"/>
								<DxColumn data-field="UOM_RTN" :caption="$t('grdreq_uom_return')" :visible="false"
                            dataType="string" :allow-editing="false" width="120" css-class="cell-align-left"/>
                <DxColumn data-field="WH_DETAIL_PK"  :caption="$t('grdreq_wh_detail_pk')"  :visible="false"
                            dataType="string" :allow-editing="false" width="60" css-class="cell-align-center"/>
								<DxColumn data-field="WH_NAME_DETAIL" :caption="$t('grdreq_wh_name_detail')" :visible="false"
                            dataType="string" :allow-editing="false" width="120" css-class="cell-align-left"/>
                <DxColumn data-field="LOC_NAME"  :caption="$t('grdreq_location_name')" :visible="false"
                            dataType="string" :allow-editing="false" width="60" css-class="cell-align-center"/>
								<DxColumn data-field="LOCATION_PK" :caption="$t('grdreq_location_pk')" :visible="false"
                            dataType="string" :allow-editing="false" width="120" css-class="cell-align-left"/>
                <DxColumn data-field="TLG_SA_SALEORDER_M_PK"  :caption="$t('grdreq_tlg_sa_saleorder_m_pk')" 
                            dataType="string" :allow-editing="false" width="60" css-class="cell-align-center"/>
								<DxColumn data-field="TOTAL_AMOUNT_MST" :caption="$t('grdreq_total_amount_mst')" :visible="false"
                            dataType="string" :allow-editing="false" width="120" css-class="cell-align-left"/>
                <DxColumn data-field="UNIT_PRICE"  :caption="$t('grdreq_unit_price')" :visible="false"
                            dataType="string" :allow-editing="false" width="60" css-class="cell-align-center"/>
								<DxColumn data-field="ITEM_AMOUNT" :caption="$t('grdreq_item_amount')" :visible="false"
                            dataType="string" :allow-editing="false" width="120" css-class="cell-align-left"/>
                <DxColumn data-field="DISCOUNT_RATE_1"  :caption="$t('grdreq_dc_rate_1')" :visible="false"
                            dataType="string" :allow-editing="false" width="60" css-class="cell-align-center"/>
								<DxColumn data-field="DISCOUNT_AMT_1" :caption="$t('grdreq_dc_amt_1')" :visible="false"
                            dataType="string" :allow-editing="false" width="120" css-class="cell-align-left"/>
                <DxColumn data-field="DISCOUNT_RATE_2"  :caption="$t('grdreq_dc_rate_2')" :visible="false"
                            dataType="string" :allow-editing="false" width="60" css-class="cell-align-center"/>
								<DxColumn data-field="DISCOUNT_AMT_2" :caption="$t('grdreq_dc_amt_2')" :visible="false"
                            dataType="string" :allow-editing="false" width="120" css-class="cell-align-left"/>
                <DxColumn data-field="DISCOUNT_RATE_3"  :caption="$t('grdreq_dc_rate_3')" :visible="false"
                            dataType="string" :allow-editing="false" width="60" css-class="cell-align-center"/>
								<DxColumn data-field="DISCOUNT_AMT_3" :caption="$t('grdreq_dc_amt_3')" :visible="false"
                            dataType="string" :allow-editing="false" width="120" css-class="cell-align-left"/>
                <DxColumn data-field="DISCOUNT_RATE_4"  :caption="$t('grdreq_dc_rate_4')" :visible="false"
                            dataType="string" :allow-editing="false" width="60" css-class="cell-align-center"/>
								<DxColumn data-field="DISCOUNT_AMT_4" :caption="$t('grdreq_dc_amt_4')" :visible="false"
                            dataType="string" :allow-editing="false" width="120" css-class="cell-align-left"/>
                <DxColumn data-field="VAT_RATE"  :caption="$t('grdreq_vat_rate')" :visible="false"
                            dataType="string" :allow-editing="false" width="60" css-class="cell-align-center"/>
								<DxColumn data-field="VAT_AMOUNT" :caption="$t('grdreq_vat_amt')" :visible="false"
                            dataType="string" :allow-editing="false" width="120" css-class="cell-align-left"/>
                <DxColumn data-field="TOTAL_AMOUNT"  :caption="$t('grdreq_total_amount')" 
                            dataType="string" :allow-editing="false" width="60" css-class="cell-align-center"/>
								<DxColumn data-field="RETURN_TYPE" :caption="$t('grdreq_return_type')" 
                            dataType="string" :allow-editing="false" width="120" css-class="cell-align-left"/>
                <DxColumn data-field="UNIT_PRICE_2"  :caption="$t('grdreq_unit_price_2')" :visible="false"
                            dataType="string" :allow-editing="false" width="60" css-class="cell-align-center"/>
								<DxColumn data-field="DISCOUNT_AMT_TT" :caption="$t('grdreq_total_dc_amount')" :visible="false"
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
              <v-btn class="ma-1" icon tile color="success" @click="isShowLeft = !isShowLeft" >
                <v-icon>{{ isShowLeft ? 'mdi-menu-left' : 'mdi-menu-right'}} </v-icon>
              </v-btn>
            </v-col>
            <v-col md="2" class="px-1 py-2">
              <v-text-field :label="$t('slip_no')" v-model="modelMaster.SLIP_NO" placeholder=" " readonly dense hide-details  />
            </v-col>
            <v-col md="1" class="px-1 py-2">
              <date-picker :inputValue="modelMaster.SLIP_DATE" :label="$t('slip_date')" @returnValue="modelMaster.SLIP_DATE = $event" placeholder=" "></date-picker>
						</v-col>
            <v-col class="px-1 py-2" md="3" align="center">
               <v-select v-model="modelMaster.TCO_COMPANY_PK" :label="$t('company_name')" item-value="CODEKEY" item-text="CODEDESC" :items="dataList.lstSlipType" 
                          placeholder=" " readonly dense cache-items hide-details />
            </v-col>
            <v-col class="px-1 py-2" md="2" align="center">
              <b style="color:red; " >{{$t(modelMaster.STATUS)}}</b>
            </v-col>
            <v-col md="3" class="px-1 py-2" align="right">
							<v-btn icon tile color="success" :disabled="gw_btnSave.disabled" @click="onClickButton('btnAddNew')" dark>
                <v-icon>mdi-plus-thick</v-icon>
							</v-btn>
							<v-btn icon v-show="gw_btnSave.visibled" tile color="success" :disabled="gw_btnSave.disabled" @click="onClickButton('btnSave')" :title="$t('btn_save')">
								<v-icon>mdi-content-save</v-icon>
							</v-btn>
							<v-btn icon v-show="gw_btnDelete.visibled" tile color="error" :disabled="gw_btnDelete.disabled" @click="onClickButton('btnDelete')" :title="$t('btn_del')">
                <v-icon>mdi-delete</v-icon>
              </v-btn>
              <v-btn icon v-show="gw_btnSubmit.visibled" tile color="#29B6F6" :disabled="gw_btnSubmit.disabled" @click="onClickButton('btnSubmit')" :title="$t('btn_submit')" >
                <v-icon>mdi-check</v-icon>
              </v-btn>
              <v-btn icon tile color="success" @click="onClickButton('btnPrint')" :title="$t('btn_excel')">
                <v-icon>mdi-file-excel</v-icon>
              </v-btn>
						</v-col>
          </v-row>
          <v-row  align="center" justify="space-between" no-gutters >
            <v-col md="4" class="px-1 py-2">
              <v-select v-model="modelMaster.OUT_WH_PK" :label="$t('lstoutwh')" item-value="CODEKEY" item-text="CODEDESC" :items="dataList.lstOutWH" 
                          placeholder=" "  dense hide-details />
            </v-col>
            <v-col md="3" class="px-1 py-2">
                <v-text-field v-model="modelMaster.TOTAL_AMOUNT" :label="$t('total_amount')" placeholder=" "   />
            </v-col>
            <v-col md="5" class="px-1 py-2">
              <v-text-field v-model="modelMaster.CHARGER_NAME" :label="$t('charger_name')" placeholder=" " readonly clearable dense hide-details  />
            </v-col>
          </v-row>
           <v-row  align="center" justify="space-between" no-gutters >
            <v-col md="12" class="px-1 py-2">
              <v-text-field v-model="modelMaster.DESCRIPTION" :label="$t('description')" placeholder=" "   />
            </v-col>
          </v-row>
          <!--v-row--  align="center" justify="space-between" no-gutters >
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
          </!--v-row-->
          <v-row align="center" justify="space-between"  no-gutters>
            <v-col md="1" class="px-1 py-0">
              <v-btn class="ma-0" v-show="gw_btnShowAllCol.visibled" :disabled="gw_btnShowAllCol.disabled" icon tile color="success" @click="onClickButton('btnShowAllCol')">
								<v-icon>{{ gw_btnShowAllCol.value == false ? 'mdi-checkbox-multiple-blank-outline' : 'mdi-checkbox-multiple-marked-outline' }} </v-icon>
							</v-btn>
            </v-col>
            <v-col md="2" class="px-1 py-0">
              
            </v-col>
            <v-col md="3" class="px-1 py-0">
              
            </v-col>
            <v-col md="6" class="px-1 py-0" align="right">
              <v-btn icon v-show="gw_btnSaveDetail.visibled" tile color="success" @click="onClickButton('btnSaveDetail')" :title="$t('btn_save')">
								<v-icon>mdi-content-save</v-icon>
							</v-btn>
              <v-btn icon v-show="gw_btnDeleteDetail.visibled" tile color="error" @click="onClickButton('btnDeleteDetail')" :title="$t('btn_del')">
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
                <DxColumn data-field="TLG_INSPECTION_M_PK" :allow-editing="false" :visible="false" />

								<DxColumn data-field="SEQ"  :caption="$t('grd2_seq')" 
                            dataType="string" :allow-editing="true" width="60" css-class="cell-align-center"/>
                  <DxColumn data-field="ITEM_PK" :allow-editing="false" :visible="false" />
                  <DxColumn data-field="ITEM_CODE" :caption="$t('grd2_item_code')"
                              dataType="string" :allow-editing="false" width="100" css-class="cell-align-left"/>
                  <DxColumn data-field="REQ_ITEM_NAME" :caption="$t('grd2_item_name')" 
                              dataType="string" :allow-editing="false" width="150" css-class="cell-align-left"/>
                   <DxColumn data-field="PO_NO" :caption="$t('grd2_po_no')" 
                              dataType="string" :allow-editing="false" width="100" css-class="cell-align-left"/>
                  <DxColumn data-field="LOT_NO" :caption="$t('grd2_lot_no')" 
                              dataType="string" :allow-editing="false" width="100" css-class="cell-align-left"/>
                  <DxColumn data-field="INSPECTION_TYPE" :caption="$t('grd2_inspection_type')" :visible="gw_btnShowAllCol.value"
                              dataType="string" :allow-editing="false" width="100" css-class="cell-align-left"/>
                  <DxColumn data-field="UOM" :caption="$t('grd2_uom')"
                              dataType="string" :allow-editing="false" width="60" css-class="cell-align-center"/>
                  <DxColumn data-field="QC_QTY" :caption="$t('grd2_qc_qty')"  :set-cell-value="setQC_Qty_DefectQty"
                              dataType="number" format="###,###,###" :allow-editing="true" width="100" css-class="cell-align-right"/>
                  <DxColumn data-field="UNIT_PRICE" :caption="$t('grd2_u_price')" :visible="gw_btnShowAllCol.value"
                              dataType="number" format="###,###,###.##" :allow-editing="true" width="100" css-class="cell-align-right"/>
                  <DxColumn data-field="UPDATE_UNIT_PRICE" :caption="$t('grd2_update_u_price')" :visible="gw_btnShowAllCol.value"
                              dataType="number" format="###,###,###.##" :allow-editing="true" width="100" css-class="cell-align-right"/>            
                  <DxColumn data-field="ITEM_AMOUNT" :caption="$t('grd2_item_amt')" :visible="gw_btnShowAllCol.value"
                              dataType="number" format="###,###,###.##" :allow-editing="true" width="100" css-class="cell-align-right"/>
                  <DxColumn data-field="DISCOUNT_RATE_1" :caption="$t('grd2_dc_rate_1')" :visible="gw_btnShowAllCol.value"
                              dataType="number" format="###,###,###.##" :allow-editing="false" width="70" css-class="cell-align-right"/>
                  <DxColumn data-field="DISCOUNT_AMT_1" :caption="$t('grd2_dc_amt_1')" :visible="gw_btnShowAllCol.value"
                              dataType="number" format="###,###,###.##" :allow-editing="false" width="80" css-class="cell-align-right"/>
                  <DxColumn data-field="DISCOUNT_RATE_2" :caption="$t('grd2_dc_rate_2')" :visible="gw_btnShowAllCol.value"
                              dataType="number" format="###,###,###.##" :allow-editing="false" width="70" css-class="cell-align-right"/>
                  <DxColumn data-field="DISCOUNT_AMT_2" :caption="$t('grd2_dc_amt_2')" :visible="gw_btnShowAllCol.value"
                              dataType="number" format="###,###,###.##" :allow-editing="false" width="80" css-class="cell-align-right"/>
                  <DxColumn data-field="DISCOUNT_RATE_3" :caption="$t('grd2_dc_rate_3')" :visible="gw_btnShowAllCol.value"
                              dataType="number" format="###,###,###.##" :allow-editing="false" width="70" css-class="cell-align-right"/>
                  <DxColumn data-field="DISCOUNT_AMT_3" :caption="$t('grd2_dc_amt_3')" :visible="gw_btnShowAllCol.value"
                              dataType="number" format="###,###,###.##" :allow-editing="false" width="80" css-class="cell-align-right"/>
                  <DxColumn data-field="DISCOUNT_RATE_4" :caption="$t('grd2_dc_rate_4')" :visible="gw_btnShowAllCol.value"
                              dataType="number" format="###,###,###.##" :allow-editing="false" width="70" css-class="cell-align-right"/>
                  <DxColumn data-field="DISCOUNT_AMT_4" :caption="$t('grd2_dc_amt_4')" :visible="gw_btnShowAllCol.value"
                              dataType="number" format="###,###,###.##" :allow-editing="false" width="80" css-class="cell-align-right"/>
                   <DxColumn data-field="DISCOUNT_RATE" :caption="$t('grd2_dc_rate')" :visible="gw_btnShowAllCol.value"
                              dataType="number" format="###,###,###.##" :allow-editing="false" width="70" css-class="cell-align-right"/>            
                  <DxColumn data-field="DISCOUNT_AMT_TT" :caption="$t('grd2_dc_amt_tt')" :visible="gw_btnShowAllCol.value"
                              dataType="number" format="###,###,###.##" :allow-editing="false" width="100" css-class="cell-align-right"/>
                  <DxColumn data-field="VAT_AMOUNT" :caption="$t('grd2_vat_amt')" :visible="gw_btnShowAllCol.value"
                              dataType="number" format="###,###,###.##" :allow-editing="true" width="100" css-class="cell-align-right"/>
                  <DxColumn data-field="TOTAL_AMOUNT" :caption="$t('grd2_total_amount')" 
                              dataType="number" format="###,###,###.##" :allow-editing="true" width="100" css-class="cell-align-right"/>
                   <DxColumn data-field="GOOD_QTY" :caption="$t('grd2_good_qty')"  :set-cell-value="setGood_Qty_DefectQty" 
                              dataType="number" format="###,###,###.##" :allow-editing="true" width="100" css-class="cell-align-right"/>
                   <DxColumn data-field="DEFECT_QTY" :caption="$t('grd2_defect_qty')" 
                              dataType="number" format="###,###,###.##" :allow-editing="false" width="100" css-class="cell-align-right"/>
                  <DxColumn data-field="DEFECT_TOTAL_QTY" :caption="$t('grd2_total_defect')" 
                              dataType="number" format="###,###,###.##" :allow-editing="false" width="100" css-class="cell-align-right"/>           
                  <DxColumn data-field="REWORK_QTY" :caption="$t('grd2_rework_qty')"  :set-cell-value="setRework_Qty_TotalDefect" 
                              dataType="number" format="###,###,###.##" :allow-editing="true" width="100" css-class="cell-align-right"/>
                  <DxColumn data-field="DISCARD_QTY" :caption="$t('grd2_discard_qty')" :set-cell-value="setDiscard_Qty_TotalDefect"
                              dataType="number" format="###,###,###.##" :allow-editing="true" width="100" css-class="cell-align-right"/>
                  <DxColumn data-field="DEFECT_ID1" :caption="$t('grd2_defect_id1')" :visible="gw_btnShowAllCol.value"
                              dataType="string" :allow-editing="false" width="150" css-class="cell-align-left"/>            
                  <DxColumn data-field="DEFECT_QTY1" :caption="$t('grd2_defect_qty1')" :visible="gw_btnShowAllCol.value"
                              dataType="number" format="###,###,###.##" :allow-editing="false" width="100" css-class="cell-align-right"/>
                  <DxColumn data-field="DEFECT_ID2" :caption="$t('grd2_defect_id2')" :visible="gw_btnShowAllCol.value"
                              dataType="string" :allow-editing="false" width="150" css-class="cell-align-left"/>            
                  <DxColumn data-field="DEFECT_QTY2" :caption="$t('grd2_defect_qty2')" :visible="gw_btnShowAllCol.value"
                              dataType="number" format="###,###,###.##" :allow-editing="false" width="100" css-class="cell-align-right"/>
                  <DxColumn data-field="DEFECT_ID3" :caption="$t('grd2_defect_id3')" :visible="gw_btnShowAllCol.value"
                              dataType="string" :allow-editing="false" width="150" css-class="cell-align-left"/>            
                  <DxColumn data-field="DEFECT_QTY3" :caption="$t('grd2_defect_qty3')" :visible="gw_btnShowAllCol.value"
                              dataType="number" format="###,###,###.##" :allow-editing="false" width="100" css-class="cell-align-right"/>
                  <DxColumn data-field="DEFECT_ID_OTHER" :caption="$t('grd2_defect_id_other')" :visible="gw_btnShowAllCol.value" 
                              dataType="string" :allow-editing="false" width="150" css-class="cell-align-left"/>            
                  <DxColumn data-field="DEFECT_OTHER_QTY" :caption="$t('grd2_defect_other_qty')" :visible="gw_btnShowAllCol.value"
                              dataType="number" format="###,###,###.##" :allow-editing="false" width="100" css-class="cell-align-right"/>   
                  <DxColumn data-field="GOOD_IN_WH_PK" :allow-editing="false" :visible="false" />   
                  <DxColumn data-field="GOOD_WH_NAME" :caption="$t('grd2_good_wh_name')" 
                              dataType="string" :allow-editing="false" width="120" css-class="cell-align-left"/>
                  <DxColumn data-field="GOOD_IN_LOCATION_PK" :allow-editing="false" :visible="false" />
                  <DxColumn data-field="GOOD_LOCATION_NAME" :caption="$t('grd2_good_location_name')" 
                              dataType="string" :allow-editing="false" width="120" css-class="cell-align-left"/>
                  <DxColumn data-field="REWORK_IN_WH_PK" :allow-editing="false" :visible="false" />
                  <DxColumn data-field="REWORK_WH_NAME" :caption="$t('grd2_rework_wh_name')" 
                              dataType="string" :allow-editing="false" width="120" css-class="cell-align-left"/>
                  <DxColumn data-field="DISCARD_IN_WH_PK" :allow-editing="false" :visible="false" />
                  <DxColumn data-field="DISCARD_WH_NAME" :caption="$t('grd2_discard_wh_name')" 
                              dataType="string" :allow-editing="false" width="120" css-class="cell-align-left"/>
                  <DxColumn data-field="DEFECT_IN_LOCTION_PK" :allow-editing="false" :visible="false" />
                  <DxColumn data-field="DEFECT_LOCTION_NAME" :caption="$t('grd2_defect_location_name')" 
                              dataType="string" :allow-editing="false" width="120" css-class="cell-align-left"/>
                  <DxColumn data-field="DESCRIPTION" :caption="$t('grd2_description')" 
                              dataType="string" :allow-editing="true" width="150" css-class="cell-align-left"/>
                   <DxColumn data-field="RTN_TYPE" :caption="$t('grd2_rtn_type')" 
                              dataType="string" :allow-editing="false" width="100" css-class="cell-align-left" >
                    <DxLookup display-expr="CODEDESC" value-expr="CODEKEY" :data-source="dataList.lstRtnType" />
                  </DxColumn>
                  <DxColumn data-field="PARTNER_PK" :allow-editing="false" :visible="false" />
                  <DxColumn data-field="PARTNER_NAME" :caption="$t('grd2_partner_name')" 
                              dataType="string" :allow-editing="false" width="120" css-class="cell-align-left"/> 
                  <DxColumn data-field="REMARK" :caption="$t('grd2_remark')" 
                              dataType="string" :allow-editing="false" width="150" css-class="cell-align-left"/>
                   <DxColumn data-field="SALEORDER_M_PK" :allow-editing="false" :visible="false" />
                   <DxColumn data-field="WH_LOC_OUT_PK" :allow-editing="false" :visible="false" />
                   <DxColumn data-field="OUT_LOCATION" :allow-editing="false" :visible="false" />
                   <DxColumn data-field="TABLE_PK" :allow-editing="false" :visible="false" />
                   <DxColumn data-field="TABLE_NAME" :allow-editing="false" :visible="false" />                
                  <!--DxColumn data-field="IN_DATE" :caption="$t('grd1_in_date')" 
                              data-type="date" format="yyyy-MM-dd"  :allow-editing="false" width="100" css-class="cell-align-center"/-->
                  <!--DxColumn-- data-field="IN_RTN_TYPE" :caption="$t('grd2_in_rtn_type')" 
                              dataType="string" :allow-editing="false" width="100" css-class="cell-align-left" >
                    <DxLookup display-expr="CODEDESC" value-expr="CODEKEY" :data-source="dataList.lstRtnType" />
                  </!--DxColumn-->
                  
								<DxEditing mode="cell" :allow-updating="true" startEditAction="dblClick" />
								<DxSelection mode="multiple" show-check-boxes-mode="none" />
                <DxPaging :enabled="false"/>
                <DxKeyboardNavigation :edit-on-key-press="true" />
							</DxDataGrid>
            </v-col>
          </v-row>
          <v-row align="center" justify="space-between"  no-gutters>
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
          <v-row align="center" justify="space-between" no-gutters >
            <v-col md="12" class="py-1">
              <DxDataGrid column-resizing-mode="widget" ref="refGrdSearch" 
                :allow-column-resizing="true" :cache-enabled="false" :column-auto-width="$vuetify.breakpoint.smAndDown" :data-source="dsGrdSearch" 
                :height="limitHeightGrdSearch" :no-data-text="$t('no_data', 'common')"
                :show-borders="true" :show-column-lines="true" :show-row-lines="true" @cell-click="onCellClickGrdSearch" >
                <DxColumn data-field="PK" :visible="false"
                            dataType="number" :allow-editing="false" css-class="cell-align-right"/>
                <DxColumn data-field="STATUS" :caption="$t('grd1_status')" 
                            dataType="string" :allow-editing="false" width="15%" css-class="cell-align-left"/>            
                <DxColumn data-field="SLIP_NO" :caption="$t('grd1_slip_no')" 
                            dataType="string" :allow-editing="false" width="15%" css-class="cell-align-left"/>
                <DxColumn data-field="INSPECTION_DT" :caption="$t('grd1_slip_date')" 
                            data-type="date" format="yyyy-MM-dd"  :allow-editing="false" width="15%" css-class="cell-align-center"/>
								<DxColumn data-field="FULL_NAME" :caption="$t('grd1_charger_name')" 
                            dataType="string" :allow-editing="false" width="15%" css-class="cell-align-center"/>
                <DxColumn data-field="DESCRIPTION" :caption="$t('grd2_description')" 
                              dataType="string" :allow-editing="false" width="100" css-class="cell-align-left" >
                </DxColumn>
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
import DatePicker from '@/components/control/DatePicker';
import StockDetailDialog from '@/components/part/50/10/5010060_stock'
export default {
  layout: 'default',
  middleware: 'user',

  components: { CellGridTextField, CellGridSelect, CellGridCheckbox, CellGridDatePicker, 
                ConfirmDialog, AlertDialog, WarehouseDialog,
                WarehouseLocationDialog, PartnerDialog,
                'date-picker': DatePicker, 'stock-detail-dialog': StockDetailDialog},
  data: () => ({
    dataList: { lstCompany: [], lstWH: [], lstOutWH: [],  lstRtnType: []},

    modelReq : {v_FromDt: "", v_ToDt: "", v_partner_name: "", v_item: "", v_slip_no: "", v_po_no: "", v_lot_no: "", v_cust_yn: true},
    modelSearch : {v_FromDt: "", v_ToDt: "", v_Company: "", v_WH: "", v_item: "", v_slip_no: "", v_user_yn: true},

    modelMaster: {ACTION:"", PK: "", SLIP_NO: "", SLIP_DATE: "", TCO_COMPANY_PK: "", OUT_WH_PK: "", TOTAL_AMOUNT: "", CHARGER_PK: "", CHARGER_NAME: "", DESCRIPTION: ""},

    dsGrdSearch: [],

    dsGrdDetail: [],
    dsGrdReq: [],
    

    visibleDetail: {REQ_ITEM_CD: false, REQ_ITEM_NM: false, REQ_QTY: false, REQ_UOM: false, UNIT_PRICE: false, ITEM_AMT: false, VAT_RATE: false, VAT_AMT: false, IN_TOTAL_AMOUNT: false},

    objClick: "",

    isShowGDDialog: false,
    isShowLeft: true,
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
    this.modelMaster.CHARGER_NAME = this.user.USER_NAME;
    //this.modelMaster.EX_DATE = this._CurrentDate('-');
    this.modelMaster.TCO_COMPANY_PK = this.user.TCO_COMPANY_PK;
    
    this.LG_LST_5010060( ["COMPANY","",this.user.PK]);
    this.LG_LST_5010060( ["WAREHOUSE",this.user.TCO_COMPANY_PK,this.user.PK]);
    //this.LG_LST_5010060( ["CCY",this.modelSearch.v_Company,this.user.PK]);
   // this.LG_LST_5010060( ["SLIP_TYPE",this.modelSearch.v_Company,this.user.PK]);
   // this.LG_LST_5010060( ["RTN_TYPE",this.modelSearch.v_Company,this.user.PK]);

  },
  computed: {
    user() { return this.$store.getters["auth/user"] },
    limitHeightGrdSearch() { return (this.windowHeight-738) },
    limitHeightGrdDetail() { return (this.windowHeight-660) },
    limitHeightGrdReq() { return this.windowHeight-296 }, // formContainerHeight

    /*limitHeightGrdSearch() { return (this.windowHeight-450)*0.4 },
    limitHeightGrdDetail() { return (this.windowHeight-450)*0.6 },
    limitHeightGrdReq() { return this.windowHeight-290 },*/
	},
  methods: {
    resetInputData(){  
      this.modelMaster= {ACTION: "", PK: "", SLIP_NO: "", SLIP_DATE: "", STATUS:"",TCO_COMPANY_PK: "", OUT_WH_PK: "", TOTAL_AMOUNT: "", CHARGER_PK: this.user.THR_ABEMP_PK, CHARGER_NAME: this.user.USER_NAME};

      let today = new Date();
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
    onCellDblClickGrdDetail(_event){//GOOD_WH_NAME REWORK_WH_NAME DISCARD_WH_NAME
      switch(_event.column.dataField){
        case 'GOOD_WH_NAME': 
          this.$refs.refWarehouse.dialogIsShow = true;
          this.objClick = 'GrdDetail_Cell_GOOD_WH_NAME';
          this.cellDblClickGrdDetail = _event;
          break;
          case 'REWORK_WH_NAME': 
          this.$refs.refWarehouse.dialogIsShow = true;
          this.objClick = 'GrdDetail_Cell_REWORK_WH_NAME';
          this.cellDblClickGrdDetail = _event;
          break;
          case 'DISCARD_WH_NAME': 
          this.$refs.refWarehouse.dialogIsShow = true;
          this.objClick = 'GrdDetail_Cell_DISCARD_WH_NAME';
          this.cellDblClickGrdDetail = _event;
          break;
      }
    },
    callBackWarehouse(objData){
      if(objData){
        switch(this.objClick){    
          case 'GrdDetail_Cell_GOOD_WH_NAME':
            this.$refs.refGrdDetail.instance.cellValue(this.cellDblClickGrdDetail.rowIndex,"GOOD_IN_WH_PK", objData.PK);
            this.$refs.refGrdDetail.instance.cellValue(this.cellDblClickGrdDetail.rowIndex,"GOOD_WH_NAME", (objData.WH_ID+" - "+objData.WH_NAME));
            this.$refs.refGrdDetail.instance.saveEditData();
            break;
            case 'GrdDetail_Cell_REWORK_WH_NAME':
            this.$refs.refGrdDetail.instance.cellValue(this.cellDblClickGrdDetail.rowIndex,"REWORK_IN_WH_PK", objData.PK);
            this.$refs.refGrdDetail.instance.cellValue(this.cellDblClickGrdDetail.rowIndex,"REWORK_WH_NAME", (objData.WH_ID+" - "+objData.WH_NAME));
            this.$refs.refGrdDetail.instance.saveEditData();
            break;
            case 'GrdDetail_Cell_DISCARD_WH_NAME':
            this.$refs.refGrdDetail.instance.cellValue(this.cellDblClickGrdDetail.rowIndex,"DISCARD_IN_WH_PK", objData.PK);
            this.$refs.refGrdDetail.instance.cellValue(this.cellDblClickGrdDetail.rowIndex,"DISCARD_WH_NAME", (objData.WH_ID+" - "+objData.WH_NAME));
            this.$refs.refGrdDetail.instance.saveEditData();
            break;
        }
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
        
      }
    },
    setRework_Qty_TotalDefect: function(newData, value, currentRowData) {  // QC_QTY GOOD_QTY DEFECT_QTY  setQC_Qty_DefectQty setGood_Qty_DefectQty
            if (value >= 0) {
              newData.REWORK_QTY = value;
              newData.DEFECT_TOTAL_QTY = (
                (newData.REWORK_QTY + currentRowData.DISCARD_QTY)
              ).toFixed(2);
            }
          },
    setDiscard_Qty_TotalDefect: function(newData, value, currentRowData) {
        if (value >= 0) {
          newData.DISCARD_QTY = value;
          newData.DEFECT_TOTAL_QTY = (
            (newData.DISCARD_QTY + currentRowData.REWORK_QTY)
          ).toFixed(2);
        }
      }, 
      setQC_Qty_DefectQty: function(newData, value, currentRowData) {  // QC_QTY GOOD_QTY DEFECT_QTY  setQC_Qty_DefectQty setGood_Qty_DefectQty
            if (value >= 0) {
              newData.QC_QTY = value;
              newData.DEFECT_QTY = (
                (newData.QC_QTY - currentRowData.GOOD_QTY)
              ).toFixed(2);
            }
          },
    setGood_Qty_DefectQty: function(newData, value, currentRowData) {
        if (value >= 0) {
          newData.GOOD_QTY = value;
          newData.DEFECT_QTY = (
            (currentRowData.QC_QTY - newData.GOOD_QTY)
          ).toFixed(2);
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
      this.modelMaster.PK = _event.data.PK;
      this.DSO_LG_5010060_3('select');
      this.DSO_LG_5010060_4('select');
    },
    onCellDblClickGrdReq(_event){
      this.getReqDetail(_event.data);
    },
    getReqDetail(item){
      /*if(this.modelMaster.CUST_PK != item.CUST_PK && this._hasValue(this.modelMaster.CUST_PK)){
        this.showNotification("warning", "Information", this.$t('msg_please_select_goods_return_exchange_request_same_customer'));
        return;
      }
      var inQty = this.getBalance("TLG_GD_RETURN_EX_REQ_D", item.TLG_GD_RETURN_EX_D_REQ_PK, Number(item.IN_QTY));
      if(inQty>0){*/
        
        if(!this._hasValue(this.modelMaster.CUST_PK)){
          this.modelMaster.CUST_PK = item.CUST_PK;
          this.modelMaster.PARTNER_NM = item.PARTNER_NM;
        }

        let insertRow = {};
        insertRow.PK = "";
        insertRow.TLG_INSPECTION_M_PK = this.modelMaster.PK;
        insertRow.SEQ = (this.dsGrdDetail.length+1);
        insertRow.QC_QTY = item.RTN_QTY;
        insertRow.TLG_IT_ITEM_PK = item.TLG_IT_ITEM_PK;
        insertRow.ITEM_CODE = item.ITEM_CODE;
        insertRow.REQ_ITEM_NAME = item.ITEM_NAME;
        insertRow.LOT_NO = item.LOT_NO;
        insertRow.PO_NO = item.PO_NO;
        insertRow.TLG_SA_SALEORDER_M_PK = item.TLG_SA_SALEORDER_M_PK;
        insertRow.TABLE_NM = "TLG_INSPECTION_REQ_D";
        insertRow.TABLE_PK = item.TLG_INSPECTION_REQ_D_PK;
        insertRow.UNIT_PRICE = item.UNIT_PRICE;
        insertRow.UNIT_PRICE_2 = item.UNIT_PRICE_2;
        insertRow.ITEM_AMOUNT = item.ITEM_AMOUNT;
        insertRow.DISCOUNT_RATE_1 = item.DISCOUNT_RATE_1;
        insertRow.DISCOUNT_AMT_1 = item.DISCOUNT_AMT_1;
        insertRow.DISCOUNT_RATE_2 = item.DISCOUNT_RATE_2;
        insertRow.DISCOUNT_AMT_2 = item.DISCOUNT_AMT_2;
        insertRow.DISCOUNT_RATE_3 = item.DISCOUNT_RATE_3;
        insertRow.DISCOUNT_AMT_3 = item.DISCOUNT_AMT_3;
        insertRow.DISCOUNT_RATE_4 = item.DISCOUNT_RATE_4;
        insertRow.DISCOUNT_AMT_4 = item.DISCOUNT_AMT_4;
        insertRow.TAX_RATE = item.VAT_RATE; 
        insertRow.DISCOUNT_AMT_TT = item.DISCOUNT_AMT_TT;
        insertRow.VAT_AMOUNT = item.IN_VAT_AMOUNT;
        insertRow.TOTAL_AMOUNT = item.TOTAL_AMOUNT;
        insertRow.RETURN_TYPE = item.RETURN_TYPE;
        insertRow.TCO_BUSPARTNER_PK = item.TCO_BUSPARTNER_PK;
        insertRow.PARTNER_NAME = item.PARTNER_NAME;
        
        insertRow._rowstatus = "INSERT";
        insertRow.RowID = this._uniqueID();
        
        //this.calculateAmtDetail('IN', insertRow);
        this.dsGrdDetail.unshift(insertRow);
        this.$refs.refGrdDetail.instance.saveEditData();
      /*}else{
        this.showNotification("warning", "Information", this.$t('msg_total_return_qty_greater_not_than_g_retrn_exchange_request'));
        return;
      }*/
    },
    /*getBalance(objRefTableName, objRefTablePK, objReqQty){
      const dsItem = this.dsGrdDetail.filter(x => x.REF_TABLE_NM == objRefTableName && x.REF_TABLE_PK == objRefTablePK);
      var totalInqty = objReqQty;
      for(var i = 0; i < dsItem.length; i++){
        totalInqty -= dsItem[0].IN_QTY
      }
      return totalInqty<0 ? 0 : totalInqty;
    },*/
    onSaveValidate(){
     /* if(!this._hasValue(this.modelMaster.OUT_WH_PK)){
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
      }*/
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
        this.CalTotalAmount();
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
        selpro: 'LG_SEL_5070010_REQ_SEARCH',
        para: [this.modelReq.v_FromDt, this.modelReq.v_ToDt, this.modelReq.v_partner_name, this.modelReq.v_item, this.modelReq.v_slip_no, this.modelReq.v_po_no,this.modelReq.v_lot_no]
      }
      this.dsGrdReq = await this._dsoCall(dso, 'select', false);
    },
    /*NOTE: this.user.THR_ABEMP_PK,  */
		async DSO_GRD_5010060_2(action = 'update') {
      const dso = {
        type: 'grid',
        selpro: 'LG_SEL_5070010_MAIN_SEARCH',
        para: [this.modelSearch.v_Company,this.modelSearch.v_FromDt, this.modelSearch.v_ToDt,  this.modelSearch.v_WH, this.modelSearch.v_slip_no,
               this.modelSearch.v_user_yn ? "Y" : "N", this.user.THR_ABEMP_PK]
      }
      const result = await this._dsoCall(dso, 'select', false);
      if(result){
        this.dsGrdSearch = result;
      }
    },
    async DSO_LG_5010060_3(action= 'update'){
      const dso = {
        type: "control",
        selpro: "LG_SEL_5070010_MST",
        updpro: "LG_UPD_5070010_MST",
        para: [this.modelMaster.PK],

        elname: ["_rowstatus", "PK", "SLIP_NO", "SLIP_DATE","STATUS", "TCO_COMPANY_PK", "OUT_WH_PK", "TOTAL_AMOUNT","CHARGER_PK","CHARGER_NAME", "DESCRIPTION"],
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
                this.dsGrdDetail[i].TLG_INSPECTION_M_PK = this.modelMaster.PK;
              }
            this.DSO_LG_5010060_4();
          }
        }
      }
    },
    async DSO_LG_5010060_4(action = 'update') {
      const dso = {
        type: 'grid',
        selpro: 'LG_SEL_5070010_DTL',
        updpro: 'LG_UPD_5070010_DTL',
        para: [this.modelMaster.PK],
        elname: [ '_rowstatus', 'PK','TLG_INSPECTION_M_PK','SEQ','TLG_IT_ITEM_PK','ITEM_CODE','REQ_ITEM_NAME','PO_NO','LOT_NO','INSPECTION_TYPE','UOM',
                'QC_QTY','UNIT_PRICE','UNIT_PRICE_2','ITEM_AMOUNT','DISCOUNT_RATE_1','DISCOUNT_AMT_1','DISCOUNT_RATE_2','DISCOUNT_AMT_2','DISCOUNT_RATE_3','DISCOUNT_AMT_3', 
                'DISCOUNT_RATE_4','DISCOUNT_AMT_4','TAX_RATE','DISCOUNT_AMT_TT','VAT_AMOUNT','TOTAL_AMOUNT','GOOD_QTY','DEFECT_QTY','DEFECT_TOTAL_QTY','REWORK_QTY',
                'DISCARD_QTY','DEFECT_ID1','DEFECT_ID1_QTY','DEFECT_ID2','DEFECT_ID2_QTY','DEFECT_ID3','DEFECT_ID3_QTY','DEFECT_OTHER_QTY','GOOD_IN_WH_PK','IN_WH_GOOD',
                'GOOD_IN_LOCATION_PK','IN_LOCATION_GOOD','REWORK_IN_WH_PK','IN_WH_DEFECT','DEFECT_IN_WH_PK','IN_WH_DEFECT','DEFECT_IN_LOCTION_PK','IN_LOCATION_DEFECT','DESCRIPTION','RETURN_TYPE',
                'TCO_BUSPARTNER_PK','PARTNER_NAME','REMARK','TLG_SA_SALEORDER_M_PK','OUT_LOCATION_PK','OUT_LOCATION_NAME','TABLE_PK','TABLE_NAME'],
        data: this.dsGrdDetail
      }
      const result = await this._dsoCall(dso, action, false);
      if(result){
        this.dsGrdDetail = result;
        this.CalTotalAmount();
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
          this.dataList.lstWH  = await this._dsoCall(dso, 'select', false);
          this.dataList.lstWH.unshift({CODEKEY: "", CODEDESC: "All"});

          this.dataList.lstOutWH= await this._dsoCall(dso, 'select', false);
          //this.dataList.lstOutWH.unshift({CODEKEY: "", CODEDESC: "All"});

          //this.modelSearch.v_WH = "";
          //this.modelMaster.OUT_WH_PK = 335;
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
        updpro: 'LG_PRO_5070010_submit',
        para: [this.modelMaster.PK],
      }
      let row = await this._dsoCall(dso, action, false);
      if (row) {
        this.showNotification("success", "Information", this.$t('success'));
        this.DSO_LG_5010060_3('select');
        this.DSO_LG_5010060_4('select');
      }
    },
    CalTotalAmount()
    {
      this.modelMaster.TOTAL_AMOUNT=this._formatCurrency(this.dsGrdDetail.reduce((acc, item) => acc + item.TOTAL_AMOUNT, 0), "", 0)
    }
  }
}
</script>
