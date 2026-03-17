<template>
  <v-container fluid class="px-0 pt-0" v-resize="onResize" >
    <v-row>
      <v-col :md="isShowLeft ? 3 : 0" class="pa-1" v-show="isShowLeft">
        <v-card  class="pa-2 py-0" outlined tile>
          <v-row align="center" justify="space-between" no-gutters >
            <v-col md="5" class="px-1 py-2">
              <date-picker :inputValue="model_Left.v_FromDt" :label="$t('from_date')" @returnValue="model_Left.v_FromDt = $event"></date-picker>
						</v-col>
            <v-col md="5" class="px-1 py-2">
              <date-picker :inputValue="model_Left.v_ToDt" :label="$t('from_date')" @returnValue="model_Left.v_ToDt = $event"></date-picker>
						</v-col>
						<v-col md="2" class="px-1 py-2">
							<v-btn icon tile dark :color="currentTheme"  @click="onClickButton('btnSearch')">
                <v-icon>mdi-magnify</v-icon>
              </v-btn>
						</v-col>
          </v-row>
          <v-row align="center" justify="space-between" no-gutters >
						<v-col md="12"  class="px-1 py-2">
							<v-select id="lstCompanySearch" v-model="model_Left.v_Company" :label="$t('company')" :items="dataList.lstCompany" item-value="CODEKEY" item-text="CODEDESC" 
                        @change="onChangeField('lstCompanySearch')" dense cache-items hide-details />
						</v-col>
					</v-row>
          <v-row align="center" justify="space-between" no-gutters >
						<v-col md="12"  class="px-1 py-2">
							<v-select v-model="model_Left.v_WH" :label="$t('warehouse')" :items="dataList.lstWH" item-value="CODEKEY" item-text="CODEDESC" 
                      placeholder=" "  dense hide-details />
						</v-col>
					</v-row>
          <v-row align="center" justify="space-between" no-gutters >
						<v-col md="12"  class="px-1 py-2">
							<v-text-field :label="$t('item')" v-model="model_Left.v_item" placeholder=" " clearable dense hide-details  />
						</v-col>
					</v-row>
          <v-row align="center" justify="space-between" no-gutters >
						<v-col md="9"  class="px-1 py-2">
							<v-text-field :label="$t('slip_no_search')" v-model="model_Left.v_slip_no" placeholder=" " clearable dense hide-details  />
						</v-col>
            <v-col md="3"  class="px-1 py-2">
							<v-checkbox dense hide-details class="mt-0" :color="currentTheme" :label="$t('user_yn')" v-model="model_Left.v_user_yn" />
						</v-col>
					</v-row>
          <v-row align="center" justify="space-between" no-gutters >
            <v-col md="12" class="py-1">
              <DxDataGrid column-resizing-mode="widget" ref="grdSearch" 
                :allow-column-resizing="true" :cache-enabled="false" :column-auto-width="$vuetify.breakpoint.smAndDown" :data-source="dataGrid1" 
                :height="limitHeightGrd1" :no-data-text="$t('no_data', 'common')"
                :show-borders="true" :show-column-lines="true" :show-row-lines="true" @cell-click="onCellClickGrd1" >

                <DxColumn data-field="PK" :visible="false"
                            dataType="number" :allow-editing="false" css-class="cell-align-right"/>
								<DxColumn data-field="STATUS" :caption="$t('grd1_status')" 
                            dataType="string" :allow-editing="false" width="80" css-class="cell-align-center"/>
								<DxColumn data-field="SLIP_NO" :caption="$t('grd1_slip_no')" 
                            dataType="string" :allow-editing="false" width="100" css-class="cell-align-left"/>
								<DxColumn data-field="RTN_DATE" :caption="$t('grd1_date')" 
                            data-type="date" format="yyyy-MM-dd"  :allow-editing="false" width="80" css-class="cell-align-center"/>
                <DxColumn data-field="RTN_WH" :caption="$t('grd1_rtnwh')" 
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
      <v-col :md="isShowLeft ? 9 : 12" class="pa-1">
        <v-card  class="pa-2 py-0" outlined tile>
          <v-row  align="center" justify="space-between" no-gutters >
            <v-col md="1" class="px-1 py-2" align="left">
              <v-btn icon tile color="success" @click="isShowLeft = !isShowLeft" :disabled="isPopup" >
                <v-icon>{{ isShowLeft == true ? 'mdi-menu-left' : 'mdi-menu-right' }} </v-icon>
              </v-btn>
            </v-col>
            <v-col md="3" class="px-1 py-2">
              <v-text-field :label="$t('slip_no')" v-model="modelMaster.SLIP_NO" placeholder=" " readonly dense hide-details  />
            </v-col>
            <v-col md="2" class="px-1 py-2">
              <date-picker :inputValue="modelMaster.SLIP_DT" :label="$t('from_date')" @returnValue="modelMaster.SLIP_DT = $event" placeholder=" "></date-picker>
						</v-col>
            <v-col class="px-1 py-2" md="1" align="center">
              <b style="color:red; " >{{$t(modelMaster.STATUS)}}</b>
            </v-col>
            <v-col md="5" class="px-1 py-2" align="right">
							<v-btn icon v-show="!isPopup" tile color="success" :disabled="gw_btnSave.disabled" @click="onClickButton('btnAddNew')" dark>
                <v-icon>mdi-plus-thick</v-icon>
							</v-btn>
							<v-btn icon v-show="!isPopup" tile color="success" :disabled="gw_btnSave.disabled" @click="onClickButton('btnSave')" :title="$t('btn_save')">
								<v-icon>mdi-content-save</v-icon>
							</v-btn>
							<v-btn icon v-show="!isPopup" tile color="error" :disabled="gw_btnDelete.disabled" @click="onClickButton('btnDelete')" :title="$t('btn_del')">
                <v-icon>mdi-delete</v-icon>
              </v-btn>
              <v-btn icon v-show="!isPopup" tile color="#29B6F6" :disabled="modelMaster.STATUS=='APPROVED'" @click="onClickButton('btnSubmit')" :title="$t('btn_submit')" >
                <v-icon>mdi-check</v-icon>
              </v-btn>
              
              <v-tooltip bottom>
                <template v-slot:activator="{ on }">
                  <v-btn
                    icon
                    tile
                    :color="currentTheme"                   
                    :disabled="modelMaster.STATUS!='APPROVED'"
                    @click="onClickButton('btnCancel')"
                    v-on="on"
                  >
                    <v-icon>mdi-cancel</v-icon>
                  </v-btn>
                </template>
                <span>{{ $t("cancel") }}</span>
              </v-tooltip>       

              <v-btn icon tile color="success" v-show="false" @click="onClickButton('btnPrint')" :title="$t('btn_excel')">
                <v-icon>mdi-file-excel</v-icon>
              </v-btn>
						</v-col>
          </v-row>
          <v-row  align="center" justify="space-between" no-gutters >
            <v-col md="4" class="px-1 py-2">
              <v-text-field v-model="modelMaster.REF_NO" :label="$t('ref_no')" placeholder=" " clearable dense hide-details  />
            </v-col>
            <v-col md="4" class="pa-0">
              <v-row align="center" justify="space-between" no-gutters>
                <v-col md="2" class="px-1 py-2" align="right">
                  <v-btn icon tile color="success" @click="onClickLabel('RTN_WH_PK')" dark>
                    <v-icon>mdi-information-outline</v-icon>
                  </v-btn>
                </v-col>
                <v-col md="10" class="px-1 py-2" align="left">
                  <v-select v-model="modelMaster.RTN_WH_PK" :label="$t('warehouse')" item-value="CODEKEY" item-text="CODEDESC" :items="dataList.lstWH" 
                        @dblclick="onClickLabel('RTN_WH_PK')" placeholder=" " dense hide-details />
                </v-col>
              </v-row>
            </v-col>
            <v-col md="4" class="px-1 py-2">
              <v-text-field v-model="modelMaster.CHARGER_NM" :label="$t('charger_nm')" placeholder=" " readonly clearable dense hide-details  />
            </v-col>
          </v-row>
          <v-row  align="center" justify="space-between" no-gutters >
            <v-col md="3" class="px-1 py-0">
              <v-row align="center" justify="space-between" no-gutters>
                <v-col md="2" class="px-1 py-2" align="right">
                  <v-btn icon tile color="success" @click="onClickLabel('SLIP_TYPE')" dark>
                    <v-icon>mdi-information-outline</v-icon>
                  </v-btn>
                </v-col>
                <v-col md="10" class="px-1 py-2" align="left">
                  <v-select v-model="modelMaster.SLIP_TYPE" :label="$t('slip_type')" item-value="CODEKEY" item-text="CODEDESC" :items="dataList.lstSlipType" 
                          @dblclick="onClickLabel('SLIP_TYPE')" placeholder=" " dense cache-items hide-details />
                </v-col>
              </v-row>
            </v-col>
            <v-col md="3" class="px-1 py-0">
              <v-select v-model="modelMaster.PROCESS_CODE" :label="$t('process')" item-value="CODEKEY" item-text="CODEDESC" :items="dataList.lstProcessCode" 
                        placeholder=" " :readonly="isReadonly.PROCESS_CODE" dense cache-items hide-details />
            </v-col>
            <v-col md="6" class="px-1 py-0">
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
          </v-row>
          <v-row align="center" justify="space-between" no-gutters>
            <v-col md="2" class="px-1 py-2">
              <v-text-field :label="$t('total_amt')" v-model="modelMaster.TOTAL_AMT" type="number" placeholder=" " clearable dense hide-details  />
            </v-col>
            <v-col md="2" class="px-1 py-2">
              <v-select v-model="modelMaster.CCY" :label="$t('ccy_ex_rate')" item-value="CODEKEY" item-text="CODEDESC" :items="dataList.lstCCY" 
                            placeholder=" " dense cache-items hide-details />
            </v-col>
            <v-col md="2" class="px-1 py-2">
              <v-text-field :label="$t('ex_rate')" v-model="modelMaster.EX_RATE" type="number" placeholder=" " clearable dense hide-details  />
            </v-col>
            <v-col md="6" class="px-1 py-2">
              <v-textarea v-model="modelMaster.DESCRIPTION" :label="$t('description')" rows="1" placeholder=" " clearable dense hide-details  />
            </v-col>
          </v-row>
          <v-row align="center" justify="space-between"  no-gutters>
            <v-col md="1" class="px-1 py-0">
              <v-btn class="ma-0" v-show="gw_btnShowAllCol.visibled" :disabled="gw_btnShowAllCol.disabled" icon tile color="success" @click="onClickButton('btnShowAllCol')">
								<v-icon>{{  gw_btnShowAllCol.value ? 'mdi-eye' : 'mdi-eye-off' }}</v-icon>
							</v-btn>
            </v-col>
            <v-col md="2" class="px-1 py-0">
              <b style="color:blue" @click="onClickLabel('RTN_TYPE')">{{$t('rtn_type')}}</b>
            </v-col>
            <v-col md="3" class="px-1 py-0">
              <v-checkbox dense hide-details class="mt-0" :color="currentTheme" :label="$t('auto_cal_yn')" v-model="isAutoCal" />
            </v-col>
            <v-col md="6" class="px-1 py-0" align="right">
              <v-btn icon v-show="!isPopup" :disabled="gw_btnGD.disabled" tile color="#78909C" @click="onClickButton('btnGD')" :title="$t('btn_gd')">
                <v-icon>mdi-truck</v-icon>
              </v-btn>
              <v-btn icon v-show="!isPopup" tile color="#F57F17" @click="onClickButton('btnSOItemPrice')" :disabled="isProcessing" :title="$t('btn_soitemprice')">
                <v-icon>mdi-tag-outline</v-icon>
              </v-btn>
              <v-btn icon  v-show="!isPopup" :disabled="gw_btnFreeItem.disabled" tile color="#E57373" @click="onClickButton('btnFreeItem')" :title="$t('btn_freeitem')">
                <v-icon>mdi-package-variant-closed</v-icon>
              </v-btn>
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
              <DxDataGrid column-resizing-mode="widget" ref="grdDetail"
                :allow-column-resizing="true" :column-auto-width="$vuetify.breakpoint.smAndDown" :data-source="dataGrid2" 
                :height="limitHeightGrd2" :no-data-text="$t('no_data', 'common')"
                :show-borders="true" :show-column-lines="true" :show-row-lines="true" :onCellDblClick="onCellDblClickGrd2"
                @init-new-row="initNewRow" @row-inserted="rowInserted" @row-updated="checkUpdated" :onCellPrepared="onCellPrepared">

                <DxColumn data-field="PK" :allow-editing="false" :visible="false" />
                <DxColumn data-field="TLG_GD_RETURN_M_PK" :allow-editing="false" :visible="false" />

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

                <DxColumn  data-field="DC_RATE_1" :allow-editing="false" :caption="$t('dc_rate_1')" width="90" 
                            dataType="number" format="###,###,###" :visible="gw_btnShowAllCol.value" />
                <DxColumn  data-field="DC_AMT_1" :allow-editing="false" :caption="$t('dc_amt_1')" width="90" 
                            dataType="number" format="###,###,###" :visible="gw_btnShowAllCol.value" />
                <DxColumn  data-field="DC_RATE_2" :allow-editing="false" :caption="$t('dc_rate_2')" width="90" 
                            dataType="number" format="###,###,###" :visible="gw_btnShowAllCol.value" />
                <DxColumn  data-field="DC_AMT_2" :allow-editing="false" :caption="$t('dc_amt_2')" width="90" 
                            dataType="number" format="###,###,###" :visible="gw_btnShowAllCol.value" />
                <DxColumn  data-field="DC_RATE_3" :allow-editing="false" :caption="$t('dc_rate_3')" width="90" 
                            dataType="number" format="###,###,###" :visible="gw_btnShowAllCol.value" />
                <DxColumn  data-field="DC_AMT_3" :allow-editing="false" :caption="$t('dc_amt_3')" width="90" 
                            dataType="number" format="###,###,###" :visible="gw_btnShowAllCol.value" />
                <DxColumn  data-field="DC_RATE_4" :allow-editing="false" :caption="$t('dc_rate_4')" width="90" 
                            dataType="number" format="###,###,###" :visible="gw_btnShowAllCol.value" />
                <DxColumn  data-field="DC_AMT_4" :allow-editing="false" :caption="$t('dc_amt_4')" width="90" 
                            dataType="number" format="###,###,###" :visible="gw_btnShowAllCol.value" />
                <DxColumn  data-field="DC_AMT_TT" :allow-editing="false" :caption="$t('dc_amt_tt')" width="90" 
                            dataType="number" format="###,###,###" :visible="gw_btnShowAllCol.value" />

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
                            dataType="string" :allow-editing="false" width="80" css-class="cell-align-left"/>
                <DxColumn data-field="RTN_WH_PK" :allow-editing="false" :visible="false" />
                <DxColumn data-field="RTN_WH" :caption="$t('grd2_wh')" 
                            dataType="string" :allow-editing="false" width="120" css-class="cell-align-left"/>
                <DxColumn data-field="TLG_IN_WHLOC_PK" :allow-editing="false" :visible="false" />
                <DxColumn data-field="WHLOC_NM" :caption="$t('grd2_whloc')" 
                            dataType="string" :allow-editing="false" width="120" css-class="cell-align-left"/>
                <DxColumn data-field="RTN_TYPE" :caption="$t('grd2_rtn_type')" 
                            dataType="string" :allow-editing="true" width="120" css-class="cell-align-left" >
                  <DxLookup display-expr="CODEDESC" value-expr="CODEKEY" :data-source="dataList.lstRtnType" />
                </DxColumn>
                <DxColumn data-field="DESCRIPTION" :caption="$t('grd2_description')" 
                            dataType="string" :allow-editing="true" width="150" css-class="cell-align-left"/>

                <DxColumn data-field="TLG_SA_SALEORDER_D_PK" :allow-editing="false" :visible="false" />
                <DxColumn data-field="TLG_GD_OUTGO_D_PK" :allow-editing="false" :visible="false" />
                <DxColumn data-field="TLG_SA_SALEORDER_M_PK" :allow-editing="false" :visible="false" />

								<DxEditing mode="cell" :allow-updating="true" startEditAction="dblClick" />
								<DxSelection mode="multiple" show-check-boxes-mode="none" />
                <DxPaging :enabled="false"/>
							</DxDataGrid>
            </v-col>
          </v-row>
        </v-card>
      </v-col>
    </v-row>
    <v-dialog ref="refGD" max-width="1200" v-model="isShowGDDialog">
      <v-card v-resize="onResize">
        <v-card-title class="headline primary-gradient white--text py-2">{{ $t('gd_dialog') }}</v-card-title>
        <v-card-text class="pa-0">
          <v-container class="pa-0">
            <v-row align="center" justify="space-between" no-gutters >
              <v-col md="3" class="pa-1">
                <v-card  class="pa-1" outlined tile>
                  <v-row align="center" justify="space-between" no-gutters >
                    <v-col md="5" class="px-1 py-2">
                      <date-picker :inputValue="gd_Left.v_FromDt" :label="$t('from_date')" @returnValue="gd_Left.v_FromDt = $event" placeholder=" "></date-picker>
                    </v-col>
                    <v-col md="5" class="px-1 py-2">
                      <date-picker :inputValue="gd_Left.v_ToDt" :label="$t('from_date')" @returnValue="gd_Left.v_ToDt = $event" placeholder=" "></date-picker>
                    </v-col>
                    <v-col md="2" class="px-1 py-2">
                      <v-btn icon tile dark :color="currentTheme"  @click="onClickButton('btnGDSearch')">
                        <v-icon>mdi-magnify</v-icon>
                      </v-btn>
                    </v-col>
                  </v-row>
                  <v-row align="center" justify="space-between" no-gutters >
                    <v-col md="12" class="px-1 py-2">
                      <v-select id="lstCompanySearch" v-model="gd_Left.v_Company" :label="$t('company')" :items="dataList.lstCompany" item-value="CODEKEY" item-text="CODEDESC" 
                                @change="onChangeField('lstCompanyGDSearch')" placeholder=" " dense cache-items hide-details />
                    </v-col>
                  </v-row>
                  <v-row align="center" justify="space-between" no-gutters >
                    <v-col md="12" class="px-1 py-2">
                      <v-select v-model="gd_Left.v_WH" :label="$t('warehouse')" :items="dataList.lstWH" item-value="CODEKEY" item-text="CODEDESC" 
                              placeholder=" "  dense hide-details />
                    </v-col>
                  </v-row>
                  <v-row align="center" justify="space-between" no-gutters >
                    <v-col md="12" class="px-1 py-2">
                      <v-text-field :label="$t('item')" v-model="gd_Left.v_item" placeholder=" " clearable dense hide-details  />
                    </v-col>
                  </v-row>
                  <v-row align="center" justify="space-between" no-gutters >
                    <v-col md="9" class="px-1 py-2">
                      <v-text-field :label="$t('slip_no_search')" v-model="gd_Left.v_slip_no" placeholder=" " clearable dense hide-details  />
                    </v-col>
                    <v-col md="3" class="px-1 py-2">
                      <v-checkbox dense hide-details class="mt-0" :color="currentTheme" :label="$t('user_yn')" v-model="gd_Left.v_user_yn" />
                    </v-col>
                  </v-row>
                  <v-row align="center" justify="space-between" no-gutters >
                    <v-col md="12" class="pa-1">
                      <DxDataGrid column-resizing-mode="widget" ref="grdGDSearch" 
                        :allow-column-resizing="true" :cache-enabled="false" :column-auto-width="$vuetify.breakpoint.smAndDown" :data-source="dataGridGDSearch" 
                        :height="limitHeightGrd3" :no-data-text="$t('no_data', 'common')"
                        :show-borders="true" :show-column-lines="true" :show-row-lines="true" @cell-click="onCellClickGrdGDSearch" >
                        <DxPaging :enabled="false"/>
                        <DxSelection mode="single" show-check-boxes-mode="none" />
                        <DxColumn data-field="PK" :visible="false"
                                    dataType="number" :allow-editing="false" css-class="cell-align-right"/>
                        <DxColumn data-field="STATUS" :caption="$t('grdgdsearch_status')" 
                                    dataType="string" :allow-editing="false" width="80" css-class="cell-align-center"/>
                        <DxColumn data-field="SLIP_NO" :caption="$t('grdgdsearch_slip_no')" 
                                    dataType="string" :allow-editing="false" width="100" css-class="cell-align-left"/>
                        <DxColumn data-field="OUT_DATE" :caption="$t('grdgdsearch_date')" 
                                    data-type="date" format="yyyy-MM-dd"  :allow-editing="false" width="80" css-class="cell-align-center"/>
                        <DxColumn data-field="OUT_WH" :caption="$t('grdgdsearch_wh')" 
                                    dataType="string" :allow-editing="false" width="100" css-class="cell-align-left"/>
                        <DxColumn data-field="PARTNER_NM" :caption="$t('grdgdsearch_partner')" 
                                    dataType="string" :allow-editing="false" width="120" css-class="cell-align-left"/>
                        
                      </DxDataGrid>
                    </v-col>
                  </v-row>
                </v-card>
              </v-col>
              <v-col md="9" class="pa-1">
                <v-card  class="pa-1" outlined tile>
                  <v-row  align="center" justify="space-between" no-gutters >
                    <v-col md="4" class="px-1 py-2">
                      <v-text-field :label="$t('slip_no')" v-model="gd_Right.SLIP_NO" placeholder=" " readonly dense hide-details  />
                    </v-col>
                    <v-col md="2" class="px-1 py-2">
                      <v-text-field v-model="gd_Right.REF_NO" :label="$t('ref_no')" placeholder=" " readonly dense hide-details  />
                    </v-col>
                    <v-col md="2" class="px-1 py-2">
                      <date-picker :inputValue="gd_Right.SLIP_DT" :label="$t('from_date')" @returnValue="gd_Right.SLIP_DT = $event" placeholder=" " readonly></date-picker>
                    </v-col>
                    <v-col md="2" class="px-1 py-2">
                      <b style="color:red; " >{{$t(gd_Right.STATUS)}}</b>
                    </v-col>
                  </v-row>
                  <v-row  align="center" justify="space-between" no-gutters >
                    <v-col md="4" class="px-1 py-2">
                      <v-text-field v-model="gd_Right.DELI_TO_NM" :label="$t('deli_to')" placeholder=" " readonly dense hide-details  />
                    </v-col>
                    <v-col md="4" class="px-1 py-2">
                      <v-text-field v-model="gd_Right.DELI_LOC" :label="$t('deli_loc')" placeholder=" " readonly dense hide-details  />
                    </v-col>
                    <v-col md="4" class="px-1 py-2">
                      <v-text-field v-model="gd_Right.CHARGER_NM" :label="$t('charger_nm')" placeholder=" " readonly dense hide-details  />
                    </v-col>
                  </v-row>
                  <v-row  align="center" justify="space-between" no-gutters >
                    <v-col md="6" class="px-1 py-2">
                      <v-select v-model="gd_Right.DELI_WH_PK" :label="$t('deli_wh')" item-value="CODEKEY" item-text="CODEDESC" :items="dataList.lstSlipType" 
                            placeholder=" " readonly dense cache-items hide-details />
                    </v-col>
                    <v-col md="3" class="px-1 py-2">
                      <v-select v-model="gd_Right.SLIP_TYPE" :label="$t('slip_type')" item-value="CODEKEY" item-text="CODEDESC" :items="dataList.lstSlipTypeDeli" 
                            placeholder=" " readonly dense cache-items hide-details />
                    </v-col>
                    <v-col md="3" class="px-1 py-2">
                      <v-select v-model="gd_Right.TRANS_TYPE" :label="$t('trans_type')" item-value="CODEKEY" item-text="CODEDESC" :items="dataList.lstTransTypeDeli" 
                            placeholder=" " readonly dense cache-items hide-details />
                    </v-col>
                    
                  </v-row>
                  <v-row align="center" justify="space-between" no-gutters>
                    <v-col md="6" class="px-1 py-2">
                      <v-row align="center" justify="space-between" no-gutters>
                        <v-col md="12" class="px-1 py-2" align="right">
                          <v-text-field :label="$t('total_amt')" v-model="gd_Right.TOTAL_AMT" placeholder=" " readonly type="number" dense hide-details  />
                        </v-col>
                      </v-row>
                      <v-row align="center" justify="space-between" no-gutters>
                        <v-col md="6" class="px-1 py-2">
                          <v-select v-model="gd_Right.CCY" :label="$t('ccy_ex_rate')" item-value="CODEKEY" item-text="CODEDESC" :items="dataList.lstCCY" 
                                  placeholder=" "  readonly dense cache-items hide-details />
                        </v-col>
                        <v-col md="6" class="px-1 py-2">
                          <v-text-field :label="$t('ex_rate')" v-model="gd_Right.EX_RATE" type="number" placeholder=" " readonly dense hide-details  />
                        </v-col>
                      </v-row>
                    </v-col>
                    <v-col class="px-1 py-2">
                      <v-row  align="center" justify="space-between" no-gutters >
                        <v-col md="12" class="px-1 py-2">
                          <v-textarea v-model="gd_Right.DESCRIPTION" :label="$t('description')" rows="3" placeholder=" " readonly clearable dense hide-details  />
                        </v-col>
                      </v-row>
                    </v-col>
                  </v-row>
                  <v-row align="center" justify="space-between" no-gutters>
                    <v-col md="6" class="px-1 py-0" align="right">

                    </v-col>
                    <v-col md="6" class="px-1 py-0" align="right">
                      <v-btn icon v-show="gw_btnGDSelect.visibled" :disabled="gw_btnGDSelect.disabled" tile color="success" 
                          @click="onClickButton('btnGDSelect')" :title="$t('btnselect')">
                        <v-icon>mdi-check</v-icon>
                      </v-btn>
                      <v-btn icon v-show="gw_btnGDSelectAll.visibled" :disabled="gw_btnGDSelectAll.disabled" tile color="success" 
                          @click="onClickButton('btnGDSelectAll')" :title="$t('btnselectall')">
                        <v-icon>mdi-check-all</v-icon>
                      </v-btn>
                    </v-col>
                  </v-row>
                  <v-row align="center" justify="space-between" no-gutters>
                    <v-col md="12"  class="pa-1">
                      <DxDataGrid column-resizing-mode="widget" ref="refGrdGDDetail"
                        :allow-column-resizing="true" :column-auto-width="$vuetify.breakpoint.smAndDown" :data-source="dataGridGDDetal" 
                        :height="limitHeightGrd4" :no-data-text="$t('no_data', 'common')"
                        :show-borders="true" :show-column-lines="true" :show-row-lines="true">
                        <DxEditing mode="cell" :allow-updating="true" startEditAction="dblClick" />
                        <DxSelection mode="multiple" show-check-boxes-mode="none" />
                        <DxPaging :enabled="false"/>

                        <DxColumn data-field="PK" :allow-editing="false" :visible="false" />
                        <DxColumn data-field="TLG_GD_OUTGO_M_PK" :allow-editing="false" :visible="false" />

                        <DxColumn data-field="SEQ"  :caption="$t('grdgddetail_seq')" 
                                    dataType="string" :allow-editing="true" width="60" css-class="cell-align-center"/>
                        <DxColumn data-field="REF_NO" :caption="$t('grdgddetail_ref_no')" 
                                    dataType="string" :allow-editing="true" width="120" css-class="cell-align-left"/>
                        <DxColumn data-field="REQ_ITEM_PK" :allow-editing="false" :visible="false" />
                        <DxColumn data-field="REQ_ITEM_CODE" :caption="$t('grdgddetail_req_item_cd')" :visible="visibleDetail.REQ_ITEM_CD"
                                    dataType="string" :allow-editing="false" width="120" css-class="cell-align-left"/>
                        <DxColumn data-field="REQ_ITEM_NAME" :caption="$t('grdgddetail_req_item_nm')" :visible="visibleDetail.REQ_ITEM_NM"
                                    dataType="string" :allow-editing="false" width="120" css-class="cell-align-left"/>
                        
                        <DxColumn data-field="OUT_ITEM_PK" :allow-editing="false" :visible="false"/>
                        <DxColumn data-field="OUT_ITEM_CODE" :caption="$t('grdgddetail_item_cd')" 
                                    dataType="string" :allow-editing="false" width="120" css-class="cell-align-left"/>
                        <DxColumn data-field="OUT_ITEM_NAME" :caption="$t('grdgddetail_item_nm')" 
                                    dataType="string" :allow-editing="false" width="150" css-class="cell-align-left"/>
                        <DxColumn data-field="REQ_QTY" :caption="$t('grdgddetail_req_qty')" :visible="visibleDetail.REQ_QTY"
                                    dataType="number" format="###,###,###" :allow-editing="false" width="120" css-class="cell-align-right"/>
                        <DxColumn data-field="REQ_UOM" :caption="$t('grdgddetail_req_uom')" :visible="visibleDetail.REQ_UOM"
                                    dataType="string" :allow-editing="false" width="60" css-class="cell-align-left"/>
                        <DxColumn data-field="OUT_QTY" :caption="$t('grdgddetail_out_qty')" 
                                    dataType="number" format="###,###,###" :allow-editing="true" width="120" css-class="cell-align-right"/>
                        <DxColumn data-field="UOM" :caption="$t('grdgddetail_uom')" :allow-editing="false" width="60" css-class="cell-align-left"/>
                        <DxColumn data-field="UNIT_PRICE" :caption="$t('grdgddetail_unit_price')" :visible="visibleDetail.UNIT_PRICE"
                                    dataType="number" format="###,###,###.##" :allow-editing="false" width="120" css-class="cell-align-right"/>
                        <DxColumn data-field="ITEM_AMT" :caption="$t('grdgddetail_item_amt')" :visible="visibleDetail.ITEM_AMT"
                                    dataType="number" format="###,###,###.##" :allow-editing="false" width="120" css-class="cell-align-right"/>

                        <DxColumn  data-field="DC_RATE_1" :allow-editing="false" :caption="$t('dc_rate_1')" width="90" 
                                    dataType="number" format="###,###,###" :visible="gw_btnShowAllCol.value" />
                        <DxColumn  data-field="DC_AMT_1" :allow-editing="false" :caption="$t('dc_amt_1')" width="90" 
                                    dataType="number" format="###,###,###" :visible="gw_btnShowAllCol.value" />
                        <DxColumn  data-field="DC_RATE_2" :allow-editing="false" :caption="$t('dc_rate_2')" width="90" 
                                    dataType="number" format="###,###,###" :visible="gw_btnShowAllCol.value" />
                        <DxColumn  data-field="DC_AMT_2" :allow-editing="false" :caption="$t('dc_amt_2')" width="90" 
                                    dataType="number" format="###,###,###" :visible="gw_btnShowAllCol.value" />
                        <DxColumn  data-field="DC_RATE_3" :allow-editing="false" :caption="$t('dc_rate_3')" width="90" 
                                    dataType="number" format="###,###,###" :visible="gw_btnShowAllCol.value" />
                        <DxColumn  data-field="DC_AMT_3" :allow-editing="false" :caption="$t('dc_amt_3')" width="90" 
                                    dataType="number" format="###,###,###" :visible="gw_btnShowAllCol.value" />
                        <DxColumn  data-field="DC_RATE_4" :allow-editing="false" :caption="$t('dc_rate_4')" width="90" 
                                    dataType="number" format="###,###,###" :visible="gw_btnShowAllCol.value" />
                        <DxColumn  data-field="DC_AMT_4" :allow-editing="false" :caption="$t('dc_amt_4')" width="90" 
                                    dataType="number" format="###,###,###" :visible="gw_btnShowAllCol.value" />
                        <DxColumn  data-field="DC_AMT_TT" :allow-editing="false" :caption="$t('dc_amt_tt')" width="90" 
                                    dataType="number" format="###,###,###" :visible="gw_btnShowAllCol.value" />

                        <DxColumn data-field="VAT_RATE" :caption="$t('grdgddetail_vat_rate')" :visible="visibleDetail.VAT_RATE"
                                    dataType="number" format="###,###,###.##" :allow-editing="false" width="120" css-class="cell-align-right"/>
                        <DxColumn data-field="VAT_AMT" :caption="$t('grdgddetail_vat_amt')" :visible="visibleDetail.VAT_AMT"
                                    dataType="number" format="###,###,###.##" :allow-editing="false" width="120" css-class="cell-align-right"/>
                        <DxColumn data-field="TOTAL_AMT" :caption="$t('grdgddetail_total_amt')" :visible="visibleDetail.TOTAL_AMT"
                                    dataType="number" format="###,###,###.##" :allow-editing="false" width="120" css-class="cell-align-right"/>
                        <DxColumn data-field="LOT_NO" :caption="$t('grdgddetail_lot_no')" 
                                    dataType="string" :allow-editing="false" width="120" css-class="cell-align-left"/>
                        <DxColumn data-field="PO_NO" :caption="$t('grdgddetail_po_no')" 
                                    dataType="string" :allow-editing="false" width="120" css-class="cell-align-left"/>
                        <DxColumn data-field="GRADE" :caption="$t('grdgddetail_grade')" 
                                    dataType="string" :allow-editing="false" width="80" css-class="cell-align-left"/>
                        <DxColumn data-field="OUT_WH_PK" :allow-editing="false" :visible="false" />
                        <DxColumn data-field="OUT_WH_NM" :caption="$t('grdgddetail_wh')" 
                                    dataType="string" :allow-editing="false" width="120" css-class="cell-align-left"/>
                        <DxColumn data-field="TLG_IN_WHLOC_PK" :allow-editing="false" :visible="false" />
                        <DxColumn data-field="WHLOC_NM" :caption="$t('grdgddetail_whloc')" 
                                    dataType="string" :allow-editing="false" width="120" css-class="cell-align-left"/>
                        <DxColumn data-field="DESCRIPTION" :caption="$t('grdgddetail_description')" 
                                    dataType="string" :allow-editing="true" width="150" css-class="cell-align-left"/>

                        <DxColumn data-field="TLG_SA_SALEORDER_D_PK" :allow-editing="false" :visible="false" />
                        <DxColumn data-field="TLG_GD_REQ_D_PK" :allow-editing="false" :visible="false" />
                        <DxColumn data-field="TLG_SA_SALEORDER_M_PK" :allow-editing="false" :visible="false" />
                        
                      </DxDataGrid>
                    </v-col>
                  </v-row>
                </v-card>
              </v-col>
              </v-row>
          </v-container>
        </v-card-text>
      </v-card>
    </v-dialog>
    <so-item-price-dialog ref="refSOItemPriceDialog"  @callBackData="callBackSOItemPrice"></so-item-price-dialog>
    <free-item-dialog ref="refFreeItemDialog"  @callBackData="callBackFreeItem"></free-item-dialog>
    <warehouse-location-dialog ref="refWHLoc" @callBackData="callBackLocation"></warehouse-location-dialog>
    <warehouse-dialog ref="refWarehouse" @callBackData="callBackWarehouse"></warehouse-dialog>
    <partner-dialog ref="refPartnerDialog" @callBackData="callBackPartner"></partner-dialog>
    <logistic-code-dialog ref="refLogisticCode"  @callBackData="callBackLogisticCode"></logistic-code-dialog>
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
import WarehouseDialog from '@/components/dialog/WarehouseDialog'
import WarehouseLocationDialog from '@/components/dialog/WarehouseLocationDialog'
import PartnerDialog from '@/components/dialog/PartnerDialog'
import FreeItemDialog from '@/components/dialog/FreeItemDialog'
import LogisticCodeDialog from '@/components/dialog/LogisticCodeDialog'
import DatePicker from '@/components/control/DatePicker';
import SOItemPrice from '@/components/part/20/10/2010020_so_item_price'
export default {
  layout: 'default',
  middleware: 'user',

  components: { CellGridTextField, CellGridSelect, CellGridCheckbox, CellGridDatePicker, 
                ConfirmDialog, AlertDialog, LogisticCodeDialog, WarehouseDialog,
                WarehouseLocationDialog, PartnerDialog, FreeItemDialog,
                'date-picker': DatePicker, 
                'so-item-price-dialog': SOItemPrice},
  data: () => ({
    dataList: { lstCompany: [], lstWH: [], lstSlipType: [], lstCCY: [], lstRtnType: [], lstSlipTypeDeli: [], lstTransTypeDeli: [], lstProcessCode: []},

    model_Left : {v_FromDt: "", v_ToDt: "", v_Company: "", v_WH: "", v_item: "", v_slip_no: "", v_user_yn: true},

    modelMaster: { ACTION:"", PK: "", SLIP_NO: "", SLIP_DT: "", REF_NO: "", CHARGER_NM: "", PROCESS_CODE: "",
                  RTN_WH_PK: "0", SLIP_TYPE: "", TOTAL_AMT: 0, CCY: "", EX_RATE: 1, STATUS: "", 
                  CHARGER_PK: "", DESCRIPTION: "", TCO_COMPANY_PK: "", PARTNER_NM: "", TCO_BUSPARTNER_PK: ""},

    gd_Left: {v_FromDt: "", v_ToDt: "", v_Company: "", v_WH: "", v_item: "", v_slip_no: "", v_user_yn: true},

    gd_Right: {PK: "", SLIP_NO: "", SLIP_DT: "", STATUS: "", REF_NO: "", CHARGER_NM: "", CHARGER_PK: "", CHARGER_NM: "", TRANS_TYPE: "",
              DELI_TO_PK: "", DELI_TO_NM: "", DELI_LOC_PK: "", DELI_LOC: "", TOTAL_AMT: 0, CCY: "", EX_RATE: 1, 
              DESCRIPTION: "", SLIP_TYPE: "", DELI_WH_PK: ""},

    isAutoCal: true,
    isShowLeft: true,
    dataGrid1: [],

    dataGrid2: [],

    dataGridGDSearch:[],

    dataGridGDDetal: [],

    visibleDetail: {REQ_ITEM_CD: false, REQ_ITEM_NM: false, REQ_QTY: false, REQ_UOM: false, UNIT_PRICE: false, ITEM_AMT: false, VAT_RATE: false, VAT_AMT: false, TOTAL_AMT: false},
    isReadonly: {PROCESS_CODE: false},
    objClick: "",

    isShowGDDialog: false,
    isPopup: false,

    gw_btnSubmit: { disabled: false, visibled: true},
    gw_btnSave: { disabled: false, visibled: true},
    gw_btnDelete: { disabled: false, visibled: true},
    gw_btnDeleteDetail: { disabled: false, visibled: true},
    gw_btnSaveDetail: { disabled: false, visibled: true},
    gw_btnGD: { disabled: false, visibled: true},
    gw_btnFreeItem: { disabled: false, visibled: true},
    gw_btnShowAllCol: {disabled: false, visibled: true, value: false},
    gw_btnGDSelect: { disabled: false, visibled: true},
    gw_btnGDSelectAll: { disabled: false, visibled: true},
    cellDblClickGrdDetail: {},
  }),
  created() {
		/*TODO: */

  },
  watch: {
    "modelMaster.SLIP_TYPE"(val){
      this.onChangeField('SLIP_TYPE');
    }
  },
  mounted(){
    /*TODO: */
    let today = new Date();
    this.model_Left.v_FromDt = this._formatYYYYMM(today,'-')+'-01';
    this.model_Left.v_ToDt = this._CurrentDate('-');
    this.modelMaster.CHARGER_PK = this.user.THR_ABEMP_PK;
    this.modelMaster.CHARGER_NM = this.user.USER_NAME;
    this.modelMaster.SLIP_DT = this._CurrentDate('-');
    this.modelMaster.TCO_COMPANY_PK = this.user.TCO_COMPANY_PK;

    this.gd_Left.v_FromDt = this._formatYYYYMM(today,'-')+'-01';
    this.gd_Left.v_ToDt = this._CurrentDate('-');
    
    this.LG_LST_5020010( ["COMPANY","",this.user.PK]);
    this.LG_LST_5020010( ["CCY",this.model_Left.v_Company,this.user.PK]);
    this.LG_LST_5020010( ["SLIP_TYPE",this.model_Left.v_Company,this.user.PK]);
    this.LG_LST_5020010( ["RTN_TYPE",this.model_Left.v_Company,this.user.PK]);
    this.LG_LST_5020010( ["PROCESS_CODE",this.model_Left.v_Company,this.user.PK]);
  },
  computed: {
    user() { return this.$store.getters["auth/user"] },
    limitHeightGrd1() { return this.windowHeight-340 },
    limitHeightGrd2() { return this.windowHeight-350 },
    limitHeightGrd3() { return this.windowHeight-465 },
    limitHeightGrd4() { return this.windowHeight-525 },
	},
  methods: {
    resetInputData(){
      this.modelMaster= {ACTION: "", PK: "", SLIP_NO: "", SLIP_DT: "", REF_NO: "", 
                  CHARGER_NM:this.user.USER_NAME, PL_PK: "", DESCRIPTION: "", TCO_COMPANY_PK: "",
                  RTN_WH_PK: "", TOTAL_AMT: 0, CCY: "", EX_RATE: 1, STATUS: "", PARTNER_NM: "", TCO_BUSPARTNER_PK: "",
                  CHARGER_PK: this.user.THR_ABEMP_PK};

      


      let today = new Date();
      this.modelMaster.SLIP_DT = this._CurrentDate('-');
      this.modelMaster.SLIP_TYPE = this.dataList.lstSlipType.length>0 ? this.dataList.lstSlipType[0].CODEKEY : "";
      this.modelMaster.CCY = this.dataList.lstCCY.length>0 ? this.dataList.lstCCY[0].CODEKEY : "";
      this.modelMaster.TCO_COMPANY_PK = this.user.TCO_COMPANY_PK;
      this.dataGrid2 = [];

      if(this.modelMaster.SLIP_TYPE == "10"){
        this.modelMaster.RTN_WH_PK = 481; //wh410
      }else if(this.modelMaster.SLIP_TYPE == "20"){
        this.modelMaster.RTN_WH_PK = 335; //wh400
      }
      this.onChangeField('SLIP_TYPE');

      this.gw_btnSubmit.visibled = false;
      this.gw_btnSave.visibled = true;
      this.gw_btnDelete.visibled = false;
		},
    onClickButton(obj){
      switch(obj){
        case 'btnSearch':
          this.$refs.grdSearch.instance.deselectAll();
          this.DSO_GRD_5020010([this.model_Left.v_FromDt.replace(/-/g,''), this.model_Left.v_ToDt.replace(/-/g,''), this.model_Left.v_WH, this.model_Left.v_slip_no, 
                                this.model_Left.v_item, this.user.THR_ABEMP_PK, this.model_Left.v_user_yn ? 'Y' : 'N', this.model_Left.v_Company, this.user.PK]);
          break;
        case 'btnAddNew':
          this.resetInputData();
          this.modelMaster.ACTION = "INSERT";
          break;
        case 'btnSave':
          if(this.onSaveValidate()){
            this.objClick = 'btnSave';
            this.$refs.confirmDialog.showConfirm(this.$t('do_you_want_save'));
          }
          
          break;
        case 'btnDelete':
          this.objClick = "btnDelete";
					this.$refs.confirmDialog.showConfirm(this.$t("do_you_want_delete"),"warning");
          break;
        case 'btnSubmit':
          this.objClick = "btnSubmit";
					this.$refs.confirmDialog.showConfirm(this.$t("do_you_want_submit"));
          break;
        case "btnCancel":
          this.objClick = "btnCancel";
          this.$refs.confirmDialog.showConfirm(this.$t("do_you_want_cancel"),"warning");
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
          this.$refs.refFreeItemDialog.dataGrid1 = [];
          this.$refs.refFreeItemDialog.dataGrid2 = [];
          break;
        case 'btnGD':
          this.isShowGDDialog = true;
          if(this.dataList.lstSlipTypeDeli.length == 0){
            this.LG_LST_5020010( ["SLIP_TYPE_DELI",this.model_Left.v_Company,this.user.PK]);
          }
          if(this.dataList.lstTransTypeDeli.length == 0){
            this.LG_LST_5020010( ["TRANS_TYPE_DELI",this.model_Left.v_Company,this.user.PK]);
          }
         //this.$refs.refCurrentStockDialog.dialogIsShow = true;
          
          break;
        case 'btnSaveDetail':
          this.objClick = 'btnSaveDetail';
          this.$refs.confirmDialog.showConfirm(this.$t('do_you_want_save'));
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
            this.DSO_LG_5020010_1('update');
          }
          else if(this.objClick == "btnDelete"){
            this.modelMaster.ACTION = "DELETE";
            this.modelMaster._rowstatus = "DELETE";
            this.DSO_LG_5020010_1('update');
          }
          else if(this.objClick=="btnSaveDetail"){
            if(this.modelMaster.PK == ""){
              this.objClick = "btnSave";
              this.onClickButton('btnAgreeCF');
            }else{
              this.DSO_LG_5020010_2();
            }
          }
          else if(this.objClick == "btnSubmit"){
            this.LG_PRO_5020010('SUBMIT');
          } else if (this.objClick == "btnCancel") {
            this.LG_PRO_5020010('CANCEL');
          }
          
          else if(this.objClick =="btnDeleteDetail"){
            let arrRowSelected =  this.$refs.grdDetail.instance.getSelectedRowsData();
            let isUpdate = false;
            for(let i = 0; i < arrRowSelected.length; i++){
              if(this._hasValue(arrRowSelected[i].PK)){
                let arrIdx = this.dataGrid2.findIndex(e => e.PK == arrRowSelected[i].PK);
                this.dataGrid2[arrIdx]._rowstatus = 'DELETE';
                isUpdate = true;
              }else{
                let arrIdx = this.dataGrid2.findIndex(e => e.RowID == arrRowSelected[i].RowID);
                this.dataGrid2.splice(arrIdx,1);
              }
            }
            if(isUpdate){
              this.DSO_LG_5020010_2();
            }
          }
          break;
          case 'btnShowAllCol':
              this.gw_btnShowAllCol.value = !this.gw_btnShowAllCol.value;

            break;
          case 'btnGDSearch':
            this.$refs.grdSearch.instance.deselectAll();
            this.DSO_GRD_5020010_POP_GD_1([this.gd_Left.v_FromDt.replace(/-/g,''), this.gd_Left.v_ToDt.replace(/-/g,''),  this.gd_Left.v_slip_no, this.gd_Left.v_item,
                                  this.user.THR_ABEMP_PK, this.gd_Left.v_user_yn ? 'Y' : 'N', this.gd_Left.v_WH, this.gd_Left.v_Company, this.user.PK]);
            break;
          case 'btnGDSelect':
            this.isShowGDDialog = false;
            var _objData = [];
            var arrRowSelected =  this.$refs.refGrdGDDetail.instance.getSelectedRowsData();
            for(let i = 0; i < arrRowSelected.length; i++){
              _objData.push(arrRowSelected[i]);
            }
            this.getItemFromGD(_objData);
            break;
          case 'btnGDSelectAll':
            this.isShowGDDialog = false;
            this.getItemFromGD(this.dataGridGDDetal);
            break;
          case 'btnSOItemPrice':
            this.$refs.refSOItemPriceDialog.dialogIsShow = true;
            break;
      }
    },
    onClickLabel(obj){
      switch(obj){
        case 'PARTNER':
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
        case 'RTN_WH_PK':
          this.$refs.refWarehouse.dialogIsShow = true;
          this.objClick = 'RTN_WH_PK';
        break;
      }
    },
    onChangeField(obj){
      switch(obj){
        case 'lstCompanySearch':
          this.LG_LST_5020010( ["WAREHOUSE",this.model_Left.v_Company,this.user.PK]);
          break;
        case 'SLIP_TYPE':
          this.isReadonly.PROCESS_CODE = false;
          if(this.modelMaster.SLIP_TYPE == "10"){
            this.modelMaster.PROCESS_CODE = "10";
            this.modelMaster.RTN_WH_PK = 481; //wh410
            this.isReadonly.PROCESS_CODE = true;
          }else if(this.modelMaster.SLIP_TYPE == "20"){
            this.modelMaster.RTN_WH_PK = 335; //wh400
          }
          break;
      }
    },
    onCellClickGrd1(_event){
      if(_event.data){
        this.modelMaster.PK = _event.data.PK;
        this.DSO_LG_5020010_1('select');
        this.DSO_LG_5020010_2('select');
      }
    },
    onCellClickGrdGDSearch(_event){
      if(_event.data){
        this.gd_Left.PK = _event.data.PK;
        this.LG_SEL_5020010_POP_GD_2([this.gd_Left.PK]);
        this.DSO_GRD_5020010_POP_GD_3([this.gd_Left.PK]);
      }
    },
    onCellDblClickGrd2(_event){
      switch(_event.column.dataField){
        case 'RTN_WH': 
          this.$refs.refWarehouse.dialogIsShow = true;
          this.objClick = 'GrdDetail_Cell_RTN_WH';
          this.cellDblClickGrdDetail = _event;
          break;
        case 'WHLOC_NM':
          this.$refs.refWHLoc.dialogIsShow = true;
          this.$refs.refWHLoc.gw_WarehousePK.value = this._hasValue(_event.data.RTN_WH_PK) ? _event.data.RTN_WH_PK : this.modelMaster.RTN_WH_PK;
          this.objClick = 'GrdDetail_Cell_WHLOC';
          this.cellDblClickGrdDetail = _event;
          break;
        case 'ITEM_CD':

          break;
        case 'ITEM_NM':

          break;
      }
    },
    onSaveValidate(){
      if(this.modelMaster.RTN_WH_PK == ""){
        this.showNotification("error", "Information", this.$t('msg_please_input_retutn_warehouse'));
        return false;
      }else if (this.modelMaster.TCO_BUSPARTNER_PK == ""){
        this.showNotification("error", "Information", this.$t('msg_please_input_customer'));
        return false;
      }
      return true;
    },
    getItemFromGD(objData){
      if(objData){
        objData.forEach(item => {
          let insertRow = {};
          insertRow.SEQ = (this.dataGrid2.length+1);
          insertRow.REF_NO = item.REF_NO;
          insertRow.ITEM_CD = item.OUT_ITEM_CODE;
          insertRow.ITEM_NM = item.OUT_ITEM_NAME;
          insertRow.RETURN_QTY = item.OUT_QTY;
          insertRow.UOM = item.UOM;
          insertRow.REF_QTY = item.REF_QTY;
          insertRow.REF_UOM = item.REF_UOM;
          insertRow.REF_QTY_2 = item.REF_QTY_2;
          insertRow.REF_UOM_2 = item.REF_UOM_2;
          insertRow.UNIT_PRICE = item.UNIT_PRICE;
          insertRow.ITEM_AMT = item.ITEM_AMT;
          insertRow.VAT_RATE = item.VAT_RATE;
          insertRow.VAT_AMT = item.VAT_AMT;
          insertRow.TOTAL_AMT = item.TOTAL_AMT;
          insertRow.LOT_NO = item.LOT_NO;
          insertRow.PO_NO = item.PO_NO;
          insertRow.WHLOC_NM = "";
          insertRow.DESCRIPTION = "";
          insertRow.TLG_GD_RETURN_M_PK = this.modelMaster.PK;
          insertRow.TLG_IN_WHLOC_PK = "";
          insertRow.REQ_ITEM_PK = "";
          insertRow.RTN_TYPE = "";
          insertRow.RETURN_ITEM_PK = item.OUT_ITEM_PK;
          insertRow.GRADE = item.GRADE;
          insertRow.TLG_GD_OUTGO_D_PK = item.TLG_GD_OUTGO_M_PK;
          insertRow.TLG_SA_SALEORDER_D_PK = item.TLG_SA_SALEORDER_D_PK;
          insertRow.TLG_SA_SALEORDER_M_PK = item.TLG_SA_SALEORDER_M_PK;
          insertRow.RTN_WH_PK = "";
          insertRow.RTN_WH = "";
          insertRow.DC_RATE_1 = item.DC_RATE_1;
          insertRow.DC_RATE_2 = item.DC_RATE_2;
          insertRow.DC_RATE_3 = item.DC_RATE_3;
          insertRow.DC_RATE_4 = item.DC_RATE_4;
          insertRow.DC_AMT_1 = item.DC_AMT_1;
          insertRow.DC_AMT_2 = item.DC_AMT_2;
          insertRow.DC_AMT_3 = item.DC_AMT_3;
          insertRow.DC_AMT_4 = item.DC_AMT_4;
          insertRow.DC_AMT_TT = item.DC_AMT_TT;
          insertRow._rowstatus = "INSERT";
          insertRow.RowID = this._uniqueID();
          this.calculateAmt(insertRow);
          this.dataGrid2.unshift(insertRow);
        });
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
          case 'RTN_WH_PK':
            //this.modelMaster.RTN_WH_PK = objData.PK;
            break;
          case 'GrdDetail_Cell_RTN_WH':
            this.$refs.grdDetail.instance.cellValue(this.cellDblClickGrdDetail.rowIndex,"RTN_WH_PK", objData.PK);
            this.$refs.grdDetail.instance.cellValue(this.cellDblClickGrdDetail.rowIndex,"RTN_WH", (objData.WH_ID+" - "+objData.WH_NAME));
            this.$refs.grdDetail.instance.saveEditData();
            break;
        }
      }
    },
    callBackLogisticCode(objData){
      
    },
    callBackSOItemPrice(objData){
      if(objData){
        objData.forEach(item => {
          let insertRow = {};
          insertRow.SEQ = (this.dataGrid2.length+1);
          insertRow.REF_NO = "";
          insertRow.ITEM_CD = item.ITEM_CODE;
          insertRow.ITEM_NM = item.ITEM_NAME;
          insertRow.RETURN_QTY = 0;
          insertRow.UOM = item.ORD_UOM;
          insertRow.REF_QTY = 0;
          insertRow.REF_UOM = item.REF_UOM_1;
          insertRow.REF_QTY_2 = 0;
          insertRow.REF_UOM_2 = item.REF_UOM_2;
          insertRow.UNIT_PRICE = item.UNIT_PRICE;
          insertRow.ITEM_AMT = 0;
          insertRow.VAT_RATE = 0;
          insertRow.VAT_AMT = 0;
          insertRow.TOTAL_AMT = 0;
          insertRow.LOT_NO = "";
          insertRow.PO_NO = "";
          insertRow.WHLOC_NM = "";
          insertRow.DESCRIPTION = "";
          insertRow.TLG_GD_RETURN_M_PK = this.modelMaster.PK;
          insertRow.TLG_IN_WHLOC_PK = "";
          insertRow.REQ_ITEM_PK = "";
          insertRow.RTN_TYPE = "";
          insertRow.RETURN_ITEM_PK = item.TLG_IT_ITEM_PK;
          insertRow.GRADE = item.GRADE;
          insertRow.TLG_GD_OUTGO_D_PK = "";
          insertRow.TLG_SA_SALEORDER_D_PK = "";
          insertRow.TLG_SA_SALEORDER_M_PK = "";
          insertRow.RTN_WH_PK = "";
          insertRow.RTN_WH = "";
          insertRow.DC_RATE_1 = 0;
          insertRow.DC_RATE_2 = 0;
          insertRow.DC_RATE_3 = 0;
          insertRow.DC_RATE_4 = 0;
          insertRow.DC_AMT_1 = 0;
          insertRow.DC_AMT_2 = 0;
          insertRow.DC_AMT_3 = 0;
          insertRow.DC_AMT_4 = 0;
          insertRow.DC_AMT_TT = 0;
          insertRow._rowstatus = "INSERT";
          insertRow.RowID = this._uniqueID();
          this.calculateAmt(insertRow);
          this.dataGrid2.unshift(insertRow);
        });
      }
    },
    callBackFreeItem(objData){
      if(objData){
        objData.forEach(item => {
          let insertRow = {};
          insertRow.SEQ = (this.dataGrid2.length+1);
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
          insertRow.TLG_GD_RETURN_M_PK = this.modelMaster.PK;
          insertRow.TLG_IN_WHLOC_PK = "";
          insertRow.REQ_ITEM_PK = "";
          insertRow.RTN_TYPE = "";
          insertRow.RETURN_ITEM_PK = item.TLG_IT_ITEM_PK;
          insertRow.GRADE = item.GRADE;
          insertRow.TLG_GD_OUTGO_D_PK = "";
          insertRow.TLG_SA_SALEORDER_D_PK = "";
          insertRow.TLG_SA_SALEORDER_M_PK = "";
          insertRow.RTN_WH_PK = "";
          insertRow.RTN_WH = "";
          insertRow.DC_RATE_1 = 0;
          insertRow.DC_RATE_2 = 0;
          insertRow.DC_RATE_3 = 0;
          insertRow.DC_RATE_4 = 0;
          insertRow.DC_AMT_1 = 0;
          insertRow.DC_AMT_2 = 0;
          insertRow.DC_AMT_3 = 0;
          insertRow.DC_AMT_4 = 0;
          insertRow.DC_AMT_TT = 0;
          insertRow._rowstatus = "INSERT";
          insertRow.RowID = this._uniqueID();
          this.calculateAmt(insertRow);
          this.dataGrid2.unshift(insertRow);
        });
      }
    },
    callBackLocation(objData){
      if(objData){
        switch(this.objClick){
          case 'GrdDetail_Cell_WHLOC':
            this.$refs.grdDetail.instance.cellValue(this.cellDblClickGrdDetail.rowIndex,"TLG_IN_WHLOC_PK", objData.TLG_IN_WHLOC_PK);
            this.$refs.grdDetail.instance.cellValue(this.cellDblClickGrdDetail.rowIndex,"WHLOC_NM", objData.LOC_NAME);
            this.$refs.grdDetail.instance.saveEditData();
            break;
        }
      }
    },
    initNewRow(e) {
      e.data._rowstatus = "INSERT";
    },

    rowInserted(e) {
      this.dataGrid2.unshift(e.data);
      this.dataGrid2.pop();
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
      var dc_rate_1 = Number(item.DC_RATE_1)/100;
      var dc_rate_2 = Number(item.DC_RATE_2)/100;
      var dc_rate_3 = Number(item.DC_RATE_3)/100;
      var dc_rate_4 = Number(item.DC_RATE_4)/100;

      var dc_total_amt = 0;
      var dc_Amt_1 = Number((item_amt * dc_rate_1).toFixed(0));
      dc_total_amt += dc_Amt_1;
      var dc_Amt_2 = Number(((item_amt - dc_total_amt)*dc_rate_2).toFixed(0));
      dc_total_amt += dc_Amt_2;
      var dc_Amt_3 = Number(((item_amt - dc_total_amt)*dc_rate_3).toFixed(0));
      dc_total_amt += dc_Amt_3;
      var dc_Amt_4 = Number(((item_amt - dc_total_amt)*dc_rate_4).toFixed(0));
      dc_total_amt += dc_Amt_4;

      var total_amt = item_amt + vat_amt - dc_total_amt;

      item.ITEM_AMT = item_amt;
      item.VAT_AMT = vat_amt;
      item.DC_AMT_1 = dc_Amt_1;
      item.DC_AMT_2 = dc_Amt_2;
      item.DC_AMT_3 = dc_Amt_3;
      item.DC_AMT_4 = dc_Amt_4;
      item.DC_AMT_TT = dc_total_amt;
      item.TOTAL_AMT = total_amt;
    },
    /*NOTE: */
    async DSO_LG_5020010_2(action = 'update') {
      
      //const dataIsModified = this.dataGrid2.some(x => x._rowstatus !== "")
      this.$refs.grdDetail.instance.saveEditData();
      const dso = {
        type: 'grid',
        selpro: 'LG_SEL_5020010_2',
        updpro: 'LG_UPD_5020010_2',
        para: [ this.modelMaster.PK ],
        elname: [ '_rowstatus', 'PK', 'SEQ', 'REF_NO', 'REQ_ITEM_PK', 'RETURN_ITEM_PK', 'REQ_QTY', 'REQ_UOM', 'RETURN_QTY', 'UOM',
                  'UNIT_PRICE', 'ITEM_AMT','DC_RATE_1', 'DC_AMT_1', 'DC_RATE_2', 'DC_AMT_2', 'DC_RATE_3', 'DC_AMT_3', 'DC_RATE_4', 'DC_AMT_4', 'DC_AMT_TT',
                  'VAT_RATE', 'VAT_AMT', 'TOTAL_AMT', 'LOT_NO', 'PO_NO', 'GRADE', 'RTN_WH_PK', 'RTN_TYPE', 'DESCRIPTION', 'TLG_GD_RETURN_M_PK', 
                  'TLG_SA_SALEORDER_D_PK', 'TLG_GD_OUTGO_D_PK', 'TLG_SA_SALEORDER_M_PK', 'TLG_IN_WHLOC_PK'],
        data: this.dataGrid2
      }
      const result = await this._dsoCall(dso, action, false);
      if(result){
        this.dataGrid2 = result;
        this.$refs.grdDetail.instance.clearSelection();
      }
    },
    async DSO_LG_5020010_1(action= 'update'){
      const dso = {
        type: "control",
        selpro: "LG_SEL_5020010_1",
        updpro: "LG_UPD_5020010_1",
        para: [this.modelMaster.PK],
        elname: ["_rowstatus", "PK", "SLIP_DT", "REF_NO",  "CHARGER_PK", "RTN_WH_PK", "TCO_BUSPARTNER_PK", "TOTAL_AMT", 
                  "CCY", "EX_RATE", "DESCRIPTION", "SLIP_TYPE",  "TCO_COMPANY_PK", "PROCESS_CODE"],
        data: this.modelMaster
      };
      let row = await this._dsoCall(dso, action, false);
      
      if (row) {
        if(this.modelMaster._rowstatus == "DELETE"){
          this.resetInputData();
        }else{
            this.modelMaster = {...row};
            if(action == 'update'){
              for(let i = 0; i < this.dataGrid2.length; i++){
                this.dataGrid2[i].TLG_GD_RETURN_M_PK = this.modelMaster.PK;
              }
            this.DSO_LG_5020010_2();
          }
        }
      }
    },
    onCellPrepared(e) {
      if (e.rowType == "data" && e.column.dataField == "RETURN_QTY") {
        let colorEnableEdit = this.modelMaster.STATUS == "APPROVED" ? "" : "#E6EE9C";
        //this.$refs.grdDetail.instance.getCellElement(e.rowIndex,"EX_QTY").style.backgroundColor = colorEnableEdit;
        e.cellElement.style.backgroundColor = colorEnableEdit;
      }
    },
    onRowPrepared(e) {
      if (e.rowType == "data") {
        
      }
    },
    /*NOTE: */
    async DSO_GRD_5020010_POP_GD_2(action = 'update') {
      const dso = {
        type: 'grid',
        selpro: 'DSO_GRD_5020010_POP_GD_2',
        para: [ this.gd_Left.PK ],
        data: this.dataGridGDDetal
      }
      this.dataGridGDDetal = await this._dsoCall(dso, action, false);
      this.$refs.refGrdGDDetail.instance.clearSelection();
    },
    /*NOTE: */
		async DSO_GRD_5020010_POP_GD_1(_param) {
      const dso = {
        type: 'grid',
        selpro: 'LG_SEL_5020010_POP_GD_1',
        para: _param
      }
      this.dataGridGDSearch = await this._dsoCall(dso, 'select', false);
    },
    /*NOTE: */
    LG_SEL_5020010_POP_GD_2(_param) {
			this.isProcessing = true;
			for(let i = 0; i < _param.length; i++){
				if(!this._hasValue(_param[i])){
					_param[i] = "";
				}
			}
      this.$axios
        .$post("dso/callproc", {
          proc: "LG_SEL_5020010_POP_GD_2",
          para: _param
        })
				.then(res => {
					if(res.success){
						if (res.data.length) {
              this.gd_Right = res.data[0];
						}
					}else{
						this.$refs.alertDialog.showAlert("error", "Error Occurs", res.message.split("\n")[0]);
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
		async DSO_GRD_5020010_POP_GD_3(_param) {
      const dso = {
        type: 'grid',
        selpro: 'LG_SEL_5020010_POP_GD_3',
        para: _param
      }
      this.dataGridGDDetal = await this._dsoCall(dso, 'select', false);
    },
    /*NOTE: */
		async DSO_GRD_5020010(_param) {
      const dso = {
        type: 'grid',
        selpro: 'LG_SEL_5020010',
        para: _param
      }
      this.dataGrid1 = await this._dsoCall(dso, 'select', false);
    },
    async LG_PRO_5020010(action = 'update') {
      const dso = {
        type: 'process',
        updpro: 'LG_PRO_5020010',
        para: [action,this.modelMaster.PK],
      }
      let row = await this._dsoCall(dso, action, false);
      if (row) {
        this.showNotification("success", "Information", this.$t('success'));
        this.DSO_LG_5020010_1('select');
      }
    },
    /*NOTE: */
		async LG_LST_5020010(_param) {
			const dso = {
        type: 'list',
        selpro: 'LG_LST_5020010',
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
          this.modelMaster.RTN_WH_PK = "";
          if(this.modelMaster.SLIP_TYPE == "10"){
            this.modelMaster.RTN_WH_PK = 481; //wh410
          }else if(this.modelMaster.SLIP_TYPE == "20"){
            this.modelMaster.RTN_WH_PK = 335; //wh400
          }
          break;
        case 'SLIP_TYPE':
          this.dataList.lstSlipType = await this._dsoCall(dso, 'select', false);
          this.modelMaster.SLIP_TYPE = this.dataList.lstSlipType.length>0 ? this.dataList.lstSlipType[0].CODEKEY : "";
          this.onChangeField('SLIP_TYPE');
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
        case 'RTN_TYPE':
          this.dataList.lstRtnType = await this._dsoCall(dso, 'select', false);
          this.dataList.lstRtnType.unshift({CODEKEY: "", CODEDESC: ""});
          break;
        case 'SLIP_TYPE_DELI':
          this.dataList.lstSlipTypeDeli = await this._dsoCall(dso, 'select', false);
          this.dataList.lstSlipTypeDeli.unshift({CODEKEY: "", CODEDESC: ""});
          this.gd_Right.SLIP_TYPE = "";
          break;
        case 'TRANS_TYPE_DELI':
          this.dataList.lstTransTypeDeli = await this._dsoCall(dso, 'select', false);
          this.dataList.lstTransTypeDeli.unshift({CODEKEY: "", CODEDESC: ""});
          this.gd_Right.TRANS_TYPE = "";
          break;
        case 'PROCESS_CODE':
          this.dataList.lstProcessCode = await this._dsoCall(dso, 'select', false);
          this.modelMaster.PROCESS_CODE = "10";
          break;
      }
    },
  }
}
</script>
