<template>
<v-container fluid class="px-0 pt-0" v-resize="onResize">
  <v-row lign="center" justify="space-between" no-gutters>
    <v-col :md="isShowLeft ? 3 : 0" class="pa-1" v-show="isShowLeft">
      <v-card class="pa-1" outlined tile>
        <v-row align="center" justify="space-between" no-gutters>
          <v-col md="10" class="px-1 py-2">
            <v-row align="center" justify="space-between" no-gutters>
              <v-col md="5" class="pa-0">
                <date-picker :inputValue="model_Left.v_FromDt" :label="$t('from_date')" @returnValue="model_Left.v_FromDt = $event" placeholder=" "></date-picker>
              </v-col>
              <v-col md="2" class="pa-0" align="center"> ~ </v-col>
              <v-col md="5" class="pa-0">
                <date-picker :inputValue="model_Left.v_ToDt" :label="$t('to_date')" @returnValue="model_Left.v_ToDt = $event" placeholder=" "></date-picker>
              </v-col>
            </v-row>
          </v-col>
          <v-col md="2" class="px-1 py-2">
            <v-btn icon tile dark :color="currentTheme" @click="onClickButton('btnSearch')">
              <v-icon>mdi-magnify</v-icon>
            </v-btn>
          </v-col>
        </v-row>
        <v-row align="center" justify="space-between" no-gutters>
          <v-col md="12" class="px-1 py-2">
            <v-select id="lstCompanySearch" v-model="model_Left.v_Company" :label="$t('company')" :items="dataList.lstCompany" item-value="CODEKEY" item-text="CODEDESC" placeholder=" " @change="onChangeField('lstCompanySearch')" dense cache-items hide-details />
          </v-col>
        </v-row>
        <v-row align="center" justify="space-between" no-gutters>
          <v-col md="12" class="px-1 py-2">
            <v-select v-model="model_Left.v_WH" :label="$t('warehouse')" :items="dataList.lstWH" item-value="CODEKEY" item-text="CODEDESC" placeholder=" " dense hide-details />
          </v-col>
        </v-row>
        <v-row align="center" justify="space-between" no-gutters>
          <v-col md="12" class="px-1 py-2">
            <v-text-field :label="$t('item')" v-model="model_Left.v_item" placeholder=" " clearable dense hide-details />
          </v-col>
        </v-row>
        <v-row align="center" justify="space-between" no-gutters>
          <v-col md="8" class="px-1 py-2">
            <v-text-field :label="$t('slip_no_search')" v-model="model_Left.v_slip_no" placeholder=" " clearable dense hide-details />
          </v-col>
          <v-col md="4" class="px-1 py-2">
            <v-checkbox dense hide-details class="mt-0" :color="currentTheme" :label="$t('user_yn')" v-model="model_Left.v_user_yn" />
          </v-col>
        </v-row>
        <v-row align="center" justify="space-between" no-gutters>
          <v-col md="12" class="pa-0">
            <DxDataGrid column-resizing-mode="widget" ref="grdSearch" :allow-column-resizing="true" :cache-enabled="false" :column-auto-width="$vuetify.breakpoint.smAndDown" :data-source="dataGrid1" :height="limitHeightGrd1" :no-data-text="$t('no_data', 'common')" :show-borders="true" :show-column-lines="true" :show-row-lines="true" @cell-click="onCellClickGrd1">
              <DxPaging :enabled="false" />
              <DxColumn data-field="PK" :visible="false" dataType="number" :allow-editing="false" css-class="cell-align-right" />
              <DxColumn data-field="STATUS" :caption="$t('grd1_status')" dataType="string" :allow-editing="false" width="80" css-class="cell-align-center" />
              <DxColumn data-field="SLIP_NO" :caption="$t('grd1_slip_no')" dataType="string" :allow-editing="false" width="100" css-class="cell-align-left" />
              <DxColumn data-field="OUT_DATE" :caption="$t('grd1_date')" data-type="date" format="yyyy-MM-dd" :allow-editing="false" width="80" css-class="cell-align-center" />
              <DxColumn data-field="PARTNER_NM" :caption="$t('grd1_partner')" dataType="string" :allow-editing="false" width="120" css-class="cell-align-left" />
              <DxSelection mode="single" show-check-boxes-mode="none" />
            </DxDataGrid>
          </v-col>
        </v-row>
      </v-card>
    </v-col>
    <v-col :md="isShowLeft ? 9 : 12" class="pa-1">
      <v-card class="pa-1" outlined tile>
        <v-row align="center" justify="space-between" no-gutters>
          <v-col md="1" class="px-1 py-2" align="left">
            <v-btn icon tile color="success" @click="isShowLeft = !isShowLeft" :disabled="isPopup || isProcessing">
              <v-icon>{{ isShowLeft == true ? "mdi-menu-left" : "mdi-menu-right" }}
              </v-icon>
            </v-btn>
          </v-col>
          <v-col md="2" class="px-1 py-2">
            <v-text-field :label="$t('slip_no')" v-model="modelMaster.SLIP_NO" placeholder=" " :disabled="true" dense hide-details />
          </v-col>
          <v-col md="2" class="px-1 py-2">
            <date-picker :inputValue="modelMaster.SLIP_DT" :label="$t('slip_date')" placeholder=" " @returnValue="modelMaster.SLIP_DT = $event" :isDisabled="true"></date-picker>
          </v-col>
          <v-col class="px-1 py-2" md="2" align="center">
            <b style="color: red">{{ $t(modelMaster.STATUS) }}</b>
          </v-col>
          <v-col md="1"> <BaseButton icon_type="interface" :btn_text="$t('interface')" @onclick="OnInterface()" /></v-col>
          <v-col md="4" style="text-align: right" class="px-1 py-2">
            
            <v-btn icon tile color="success" v-show="isPopup ? false : true" :disabled="isPopup || isProcessing" @click="onClickButton('btnAddNew')" :title="$t('btn_addnew')">
              <v-icon>mdi-plus-thick</v-icon>
            </v-btn>
            <v-btn icon v-show="isPopup ? false : gw_btnSave.visibled" tile color="success" :disabled="isPopup || isProcessing" @click="onClickButton('btnSave')" :title="$t('btn_save')">
              <v-icon>mdi-content-save</v-icon>
            </v-btn>
            <v-btn icon v-show="isPopup ? false : gw_btnDelete.visibled" tile color="error" :disabled="isPopup || isProcessing" @click="onClickButton('btnDelete')" :title="$t('btn_del')">
              <v-icon>mdi-delete</v-icon>
            </v-btn>
            <v-btn icon v-show="isPopup ? false : gw_btnSubmit.visibled" tile color="#29B6F6" :disabled="isPopup || isProcessing" @click="onClickButton('btnSubmit')" :title="$t('btn_submit')">
              <v-icon>mdi-check</v-icon>
            </v-btn>
            <v-btn icon tile color="success" @click="onClickButton('btnPrint')" dark>
              <v-icon>mdi-file-excel</v-icon>
            </v-btn>
          </v-col>
        </v-row>
        <v-row align="center" justify="space-between" no-gutters v-show="this._hasValue(DAYS) ? true : false">
          <v-col md="2" class="px-1 py-2">
            <date-picker :inputValue="modelMaster.INPUT_DT" :label="$t('input_date')" @returnValue="modelMaster.INPUT_DT = $event" placeholder=" " :isDisabled="isPopup"></date-picker>
          </v-col>
          <v-col md="2" class="px-1 py-2">
            <v-menu ref="menuInputHour" :close-on-content-click="false" :return-value.sync="modelMaster.INPUT_HOUR" transition="scale-transition" offset-y max-width="290px" min-width="290px">
              <template v-slot:activator="{ on, attrs }">
                <v-text-field v-model="modelMaster.INPUT_HOUR" :label="$t('input_hour')" :disabled="isPopup" readonly hide-details dense v-bind="attrs" v-on="on"></v-text-field>
              </template>
              <v-time-picker v-model="modelMaster.INPUT_HOUR" full-width :disabled="isPopup" @click:minute="
                    $refs.menuInputHour.save(modelMaster.INPUT_HOUR)
                  "></v-time-picker>
            </v-menu>
          </v-col>
          <v-col md="2" class="px-1 py-2">
            <v-text-field v-model="FROM_HOUR" :label="$t('from_hour')" readonly hide-details dense />
          </v-col>
          <v-col md="2" class="px-1 py-2">
            <v-text-field v-model="TO_HOUR" :label="$t('to_hour')" readonly hide-details dense />
          </v-col>
          <v-col md="2" class="px-1 py-2">
            <v-text-field v-model="DAYS" :label="$t('days')" dense hide-details readonly />
          </v-col>
          <v-col md="2" class="px-1 py-2"> </v-col>
        </v-row>
        <v-row align="center" justify="space-between" no-gutters>
          <v-col md="3" class="px-1 py-2">
            <v-text-field v-model="modelMaster.REF_NO" :label="$t('ref_no')" placeholder=" " :disabled="isPopup" clearable dense hide-details />
          </v-col>
          <v-col md="2" class="px-1 py-2">
            <v-select v-model="modelMaster.SLIP_TYPE" :label="$t('slip_type')" item-value="CODEKEY" item-text="CODEDESC" :items="dataList.lstSlipType" placeholder=" " :disabled="isPopup" dense cache-items hide-details />
          </v-col>
          <v-col md="3" class="px-1 py-2">
            <v-text-field v-model="modelMaster.CHARGER_NM" :label="$t('charger_nm')" placeholder=" " readonly dense hide-details />
          </v-col>
          <v-col md="4" class="px-0 py-2">
            <v-row align="center" justify="space-between" no-gutters>
              <v-col md="1" class="pa-0" align="right">
                <v-btn icon tile color="success" @click="onClickLabel('END_USER')" dark>
                  <v-icon>mdi-information-outline</v-icon>
                </v-btn>
              </v-col>
              <v-col md="11" class="px-1 py-0" align="left">
                <v-text-field :label="$t('end_user')" v-model="modelMaster.END_USER_NM" @dblclick="onClickLabel('END_USER')" placeholder=" " readonly clearable dense hide-details />
              </v-col>
            </v-row>
          </v-col>
        </v-row>
        <v-row align="center" justify="space-between" no-gutters>
          <v-col md="5" class="pa-1">
            <v-row align="center" justify="space-between" no-gutters>
              <v-col md="1" class="pa-0" align="right">
                <v-btn icon tile color="success" @click="onClickLabel('DELI_TO')" dark>
                  <v-icon>mdi-information-outline</v-icon>
                </v-btn>
              </v-col>
              <v-col md="11" class="px-1 py-2" align="left">
                <v-text-field :label="$t('deli_to')" v-model="modelMaster.PARTNER_NM" @dblclick="onClickLabel('DELI_TO')" placeholder=" " readonly clearable dense hide-details />
              </v-col>
            </v-row>
          </v-col>
          <v-col md="4" class="pa-1">
            <v-row align="center" justify="space-between" no-gutters>
              <v-col md="1" class="pa-0" align="right">
                <v-btn icon tile color="success" @click="onClickLabel('DELI_LOC')" dark>
                  <v-icon>mdi-information-outline</v-icon>
                </v-btn>
              </v-col>
              <v-col md="11" class="px-1 py-2" align="left">
                <v-text-field :label="$t('deli_loc')" v-model="modelMaster.DELI_LOC_NM" @dblclick="onClickLabel('DELI_LOC')" placeholder=" " readonly clearable dense hide-details />
              </v-col>
            </v-row>
          </v-col>
          <v-col md="3" class="pa-1">
            <v-select :label="$t('dest_port')" v-model="modelMaster.DEST_PORT" item-value="CODEKEY" item-text="CODEDESC" :items="dataList.lstDestPort" placeholder=" " @dblclick="onClickLabel('DEST_PORT')" :disabled="isPopup" dense cache-items hide-details />
          </v-col>
        </v-row>
        <v-row align="center" justify="space-between" no-gutters>
          <v-col md="10" class="px-1 py-2">
            <v-row align="center" justify="space-between" no-gutters>
              <v-col md="2" class="px-1 py-2">
                <v-text-field :label="$t('item_amt')" v-model="modelMaster.ITEM_AMOUNT" type="number" placeholder=" " :disabled="isPopup" clearable dense hide-details />
              </v-col>
              <v-col md="2" class="px-1 py-2">
                <v-text-field :label="$t('vat_amt')" v-model="modelMaster.TAX_AMT" type="number" placeholder=" " :disabled="isPopup" clearable dense hide-details />
              </v-col>
              <v-col md="2" class="px-1 py-2">
                <v-select v-model="modelMaster.CCY" :label="$t('ccy_ex_rate')" item-value="CODEKEY" item-text="CODEDESC" :items="dataList.lstCCY" placeholder=" " :disabled="isPopup" dense cache-items hide-details />
              </v-col>
              <v-col md="2" class="px-1 py-2">
                <v-text-field :label="$t('ex_rate')" v-model="modelMaster.EX_RATE" type="number" placeholder=" " :disabled="isPopup" clearable dense hide-details />
              </v-col>
              <v-col md="2" class="px-1 py-2">
                <v-text-field :label="$t('total_amt')" v-model="modelMaster.TOTAL_AMT" type="number" placeholder=" " :disabled="isPopup" clearable dense hide-details />
              </v-col>
              <v-col md="2" class="px-1 py-2">
                <date-picker :inputValue="modelMaster.ETD" @returnValue="modelMaster.ETD = $event" :label="$t('etd')" :isDisabled="isPopup" />
              </v-col>
            </v-row>
            <v-row align="center" justify="space-between" no-gutters>
              <v-col md="2" class="px-1 py-2">
                <v-text-field :label="$t('booking_no')" v-model="modelMaster.BOOKING_NO" placeholder=" " :disabled="isPopup" clearable dense hide-details />
              </v-col>
              <v-col md="2" class="px-1 py-2">
                <v-text-field :label="$t('cont_no')" v-model="modelMaster.CONT_NO" placeholder=" " :disabled="isPopup" clearable dense hide-details />
              </v-col>
              <v-col md="2" class="px-1 py-2">
                <v-text-field :label="$t('seal_no')" v-model="modelMaster.SEAL_NO" placeholder=" " :disabled="isPopup" clearable dense hide-details />
              </v-col>
              <v-col md="2" class="px-1 py-2">
                <v-text-field :label="$t('closing_time')" v-model="modelMaster.CLOSING_TIME" placeholder=" " :disabled="isPopup" clearable dense hide-details />
              </v-col>
              <v-col md="2" class="px-1 py-2">
                <v-text-field :label="$t('vessel_name')" v-model="modelMaster.VESSEL_NAME" placeholder=" " :disabled="isPopup" clearable dense hide-details />
              </v-col>
              <v-col md="2" class="px-1 py-2">
                <date-picker :inputValue="modelMaster.ETA" @returnValue="modelMaster.ETA = $event" :label="$t('eta')" :isDisabled="isPopup" />
              </v-col>
            </v-row>
            <v-row align="center" justify="space-between" no-gutters>
              <v-col md="4" class="px-1 py-2">
                <v-text-field :label="$t('desc_ar')" v-model="modelMaster.DESC_AR" placeholder=" " :disabled="isPopup" clearable dense hide-details />
              </v-col>
              <v-col md="4" class="px-1 py-2">
                <v-text-field :label="$t('local_desc_ar')" v-model="modelMaster.LOCAL_DESC_AR" placeholder=" " :disabled="isPopup" clearable dense hide-details />
              </v-col>
              <v-col md="42" class="px-1 py-2">
                <v-text-field :label="$t('ar_voucer')" v-model="modelMaster.AR_VOUCHER" placeholder=" " :disabled="isPopup" clearable dense hide-details />
              </v-col>
            </v-row>
          </v-col>
          <v-col md="2" class="px-1 py-2">
            <v-row align="center" justify="space-between" no-gutters>
              <v-col md="12" class="px-1 py-2">
                <v-textarea v-model="modelMaster.DESCRIPTION" :label="$t('description')" rows="4" placeholder=" " :disabled="isPopup" clearable dense hide-details />
              </v-col>
            </v-row>
          </v-col>
        </v-row>
        <v-row align="center" justify="space-between" no-gutters>
          <v-col md="1" class="px-1 py-0">
            <v-btn v-show="gw_btnShowAllCol.visibled" :disabled="gw_btnShowAllCol.disabled" icon tile color="success" @click="onClickButton('btnShowAllCol')">
              <v-icon>{{
                    gw_btnShowAllCol.value == false
                      ? "mdi-checkbox-multiple-blank-outline"
                      : "mdi-checkbox-multiple-marked-outline"
                  }}
              </v-icon>
            </v-btn>
          </v-col>
          <v-col md="1" class="px-1 py-0"> </v-col>
          <v-col md="2" class="px-1 py-0">
            <b style="color: blue" @dblclick="onClickLabel('GD_TYPE')">{{
                $t("gd_type")
              }}</b>
          </v-col>
          <v-col md="2" class="px-1 py-0">
            <v-checkbox dense hide-details class="ma-0" :color="currentTheme" :label="$t('auto_cal_yn')" v-model="isAutoCal" />
          </v-col>
          <v-col md="6" class="px-1 py-0" align="right">
            <v-btn icon tile color="success" @click="onClickButton('btnStock')" :tite="$t('btn_stock')">
              <v-icon>mdi-plus-box</v-icon>
            </v-btn>
            <v-btn icon v-show="isPopup ? false : gw_btnGDReq.visibled" :disabled="isPopup ? false : gw_btnGDReq.disabled" tile color="#78909C" @click="onClickButton('btnReqGD')" :tite="$t('btn_gdreq')">
              <v-icon>mdi-clipboard-text</v-icon>
            </v-btn>
            <v-btn icon v-show="isPopup ? false : gw_btnSaveDetail.visibled" tile color="success" @click="onClickButton('btnSaveDetail')" :tite="$t('btn_save')">
              <v-icon>mdi-content-save</v-icon>
            </v-btn>
            <v-btn icon v-show="isPopup ? false : gw_btnDeleteDetail.visibled" tile color="error" @click="onClickButton('btnDeleteDetail')" :tite="$t('btn_del')">
              <v-icon>mdi-delete</v-icon>
            </v-btn>
          </v-col>
        </v-row>
        <v-row align="center" justify="space-between" no-gutters>
          <v-col md="12">
            <DxDataGrid column-resizing-mode="widget" ref="grdDetail" :allow-column-resizing="true" :column-auto-width="$vuetify.breakpoint.smAndDown" :data-source="dsGrdDetail" :height="limitHeightGrd2" :no-data-text="$t('no_data', 'common')" :row-alternation-enabled="true" :show-borders="true" :show-column-lines="true" :show-row-lines="true" :onCellDblClick="onCellDblClickGrd2" @init-new-row="initNewRow" @row-inserted="rowInserted" @row-updated="checkUpdated" :onCellPrepared="onCellPrepared">
              <DxPaging :enabled="false" />
              <DxColumn data-field="PK" :allow-editing="false" :visible="false" />
              <DxColumn data-field="TLG_GD_RETURN_M_PK" :allow-editing="false" :visible="false" />

              <DxColumn data-field="SEQ" :caption="$t('grd2_seq')" dataType="string" :allow-editing="true" width="60" css-class="cell-align-center" />
              <DxColumn data-field="REF_NO" :caption="$t('grd2_ref_no')" dataType="string" :allow-editing="true" width="120" css-class="cell-align-left" />
              <DxColumn data-field="REQ_ITEM_PK" :allow-editing="false" :visible="false" />
              <DxColumn data-field="REQ_ITEM_CD" :caption="$t('grd2_req_item_cd')" :visible="gw_btnShowAllCol.value" dataType="string" :allow-editing="false" width="120" css-class="cell-align-left" />
              <DxColumn data-field="REQ_ITEM_NM" :caption="$t('grd2_req_item_nm')" :visible="gw_btnShowAllCol.value" dataType="string" :allow-editing="false" width="120" css-class="cell-align-left" />
              <DxColumn data-field="TOTAL_BC" :caption="$t('grd2_total_bc')" :visible="gw_btnShowAllCol.value" dataType="number" format="###,###,###" :allow-editing="false" width="120" css-class="cell-align-right" />
              <DxColumn data-field="OUT_ITEM_PK" :allow-editing="false" :visible="false" />
              <DxColumn data-field="OUT_ITEM_CD" :caption="$t('grd2_item_cd')" dataType="string" :allow-editing="false" width="120" css-class="cell-align-left" />
              <DxColumn data-field="OUT_ITEM_NM" :caption="$t('grd2_item_nm')" dataType="string" :allow-editing="false" width="150" css-class="cell-align-left" />
              <DxColumn data-field="CUST_ITEM_CODE" :caption="$t('grd2_cust_item_cd')" dataType="string" :allow-editing="false" width="150" css-class="cell-align-left" :visible="gw_btnShowAllCol.value" />
              <DxColumn data-field="CUST_ITEM_NAME" :caption="$t('grd2_cust_item_nm')" dataType="string" :allow-editing="false" width="150" css-class="cell-align-left" :visible="gw_btnShowAllCol.value" />
              <DxColumn data-field="REQ_QTY" :caption="$t('grd2_req_qty')" :visible="gw_btnShowAllCol.value" dataType="number" format="###,###,###" :allow-editing="false" width="120" css-class="cell-align-right" />
              <DxColumn data-field="REQ_UOM" :caption="$t('grd2_req_uom')" :visible="gw_btnShowAllCol.value" dataType="string" :allow-editing="false" width="60" css-class="cell-align-left" />
              <DxColumn data-field="OUT_QTY" :caption="$t('grd2_out_qty')" dataType="number" format="###,###,###" :allow-editing="true" width="120" css-class="cell-align-right" />
              <DxColumn data-field="OUT_UOM" :caption="$t('grd2_uom')" :allow-editing="false" width="60" css-class="cell-align-left" />
              <DxColumn data-field="PALLET_QTY" :caption="$t('grd2_out_qty')" dataType="number" format="###,###,###" :allow-editing="true" width="120" css-class="cell-align-right" />

              <DxColumn data-field="UNIT_PRICE" :caption="$t('unit_price')" dataType="number" format="###,###,###.####" :allow-editing="true" width="120" css-class="cell-align-right" />
              <DxColumn data-field="ITEM_AMT" :caption="$t('item_amt')" dataType="number" format="###,###,###.##" :allow-editing="true" width="120" css-class="cell-align-right" />
              <DxColumn data-field="VAT_RATE" :caption="$t('vat_rate')" dataType="number" format="###,###,###.##" :allow-editing="true" width="120" css-class="cell-align-right" />
              <DxColumn data-field="VAT_AMT" :caption="$t('vat_amt')" dataType="number" format="###,###,###.##" :allow-editing="true" width="120" css-class="cell-align-right" />
              <DxColumn data-field="TOTAL_AMT" :caption="$t('total_amt')" dataType="number" format="###,###,###.##" :allow-editing="true" width="120" css-class="cell-align-right" />

              <!-- <DxColumn data-field="UNIT_PRICE" :caption="$t('grd2_unit_price')" :visible="gw_btnShowAllCol.value" dataType="number" format="###,###,###.##" :allow-editing="false" width="120" css-class="cell-align-right" /> -->
              <!-- <DxColumn data-field="ITEM_AMT" :caption="$t('grd2_item_amt')" :visible="gw_btnShowAllCol.value" dataType="number" format="###,###,###.##" :allow-editing="false" width="120" css-class="cell-align-right" /> -->
              <!-- <DxColumn data-field="VAT_RATE" :caption="$t('grd2_vat_rate')" :visible="gw_btnShowAllCol.value" dataType="number" format="###,###,###.##" :allow-editing="false" width="120" css-class="cell-align-right" /> -->
              <!-- <DxColumn data-field="VAT_AMT" :caption="$t('grd2_vat_amt')" :visible="gw_btnShowAllCol.value" dataType="number" format="###,###,###.##" :allow-editing="false" width="120" css-class="cell-align-right" /> -->
              <!-- <DxColumn data-field="TOTAL_AMT" :caption="$t('grd2_total_amt')" :visible="gw_btnShowAllCol.value" dataType="number" format="###,###,###.##" :allow-editing="false" width="120" css-class="cell-align-right" /> -->
              <DxColumn data-field="DC_RATE_1" :caption="$t('grd2_dc_rate_1')" :visible="gw_btnShowAllCol.value" dataType="number" format="###,###,###.##" :allow-editing="false" width="120" css-class="cell-align-right" />
              <DxColumn data-field="DC_AMT_1" :caption="$t('grd2_dc_amt_1')" :visible="gw_btnShowAllCol.value" dataType="number" format="###,###,###.##" :allow-editing="false" width="120" css-class="cell-align-right" />
              <DxColumn data-field="DC_RATE_2" :caption="$t('grd2_dc_rate_2')" :visible="gw_btnShowAllCol.value" dataType="number" format="###,###,###.##" :allow-editing="false" width="120" css-class="cell-align-right" />
              <DxColumn data-field="DC_AMT_2" :caption="$t('grd2_dc_amt_2')" :visible="gw_btnShowAllCol.value" dataType="number" format="###,###,###.##" :allow-editing="false" width="120" css-class="cell-align-right" />
              <DxColumn data-field="DC_RATE_3" :caption="$t('grd2_dc_rate_3')" :visible="gw_btnShowAllCol.value" dataType="number" format="###,###,###.##" :allow-editing="false" width="120" css-class="cell-align-right" />
              <DxColumn data-field="DC_AMT_3" :caption="$t('grd2_dc_amt_3')" :visible="gw_btnShowAllCol.value" dataType="number" format="###,###,###.##" :allow-editing="false" width="120" css-class="cell-align-right" />
              <DxColumn data-field="DC_RATE_4" :caption="$t('grd2_dc_rate_4')" :visible="gw_btnShowAllCol.value" dataType="number" format="###,###,###.##" :allow-editing="false" width="120" css-class="cell-align-right" />
              <DxColumn data-field="DC_AMT_4" :caption="$t('grd2_dc_amt_4')" :visible="gw_btnShowAllCol.value" dataType="number" format="###,###,###.##" :allow-editing="false" width="120" css-class="cell-align-right" />
              <DxColumn data-field="DC_AMT_TT" :caption="$t('grd2_dc_amt_tt')" :visible="gw_btnShowAllCol.value" dataType="number" format="###,###,###.##" :allow-editing="false" width="120" css-class="cell-align-right" />
              <DxColumn data-field="LOT_NO" :caption="$t('grd2_lot_no')" dataType="string" :allow-editing="false" width="120" css-class="cell-align-left" />
              <DxColumn data-field="PO_NO" :caption="$t('grd2_po_no')" dataType="string" :allow-editing="false" width="120" css-class="cell-align-left" />
              <DxColumn data-field="GRADE" :caption="$t('grd2_grade')" dataType="string" :allow-editing="false" width="80" css-class="cell-align-left" />
              <DxColumn data-field="GD_TYPE" :caption="$t('grd2_gd_type')" dataType="string" :allow-editing="true" width="120" css-class="cell-align-left">
                <DxLookup display-expr="CODEDESC" value-expr="CODEKEY" :data-source="dataList.lstRtnType" />
              </DxColumn>
              <DxColumn data-field="DELI_WH_PK" :allow-editing="false" :visible="false" />
              <DxColumn data-field="DELI_WH" :caption="$t('grd2_wh')" dataType="string" :allow-editing="false" width="120" css-class="cell-align-left" />
              <DxColumn data-field="TLG_IN_WHLOC_PK" :allow-editing="false" :visible="false" />
              <DxColumn data-field="WHLOC_NM" :caption="$t('grd2_whloc')" dataType="string" :allow-editing="false" width="120" css-class="cell-align-left" />
              <DxColumn data-field="ATT03" :caption="$t('grd2_att03')" dataType="string" :allow-editing="false" width="120" css-class="cell-align-left" />
              <DxColumn data-field="DESCRIPTION" :caption="$t('grd2_description')" dataType="string" :allow-editing="true" width="150" css-class="cell-align-left" />
              <DxColumn data-field="TLG_SA_SALEORDER_D_PK" :allow-editing="false" :visible="false" />
              <DxColumn data-field="TLG_GD_REQ_D_PK" :allow-editing="false" :visible="false" />
              <DxColumn data-field="TABLE_PK" :allow-editing="false" :visible="false" />
              <DxColumn data-field="TABLE_NM" :allow-editing="false" :visible="false" />
              <DxColumn data-field="PARENT_PK" :allow-editing="false" :visible="false" />
              <DxColumn data-field="ACC_GET_YN" :allow-editing="false" :visible="false" />
              <DxColumn data-field="TLG_CO_SALEORDER_D_PK" :allow-editing="false" :visible="false" />
              <DxColumn data-field="TLG_SA_SALEORDER_M_PK" :allow-editing="false" :visible="false" />
              <DxColumn data-field="REQ_SLIP" :allow-editing="false" :visible="false" />
              <DxColumn data-field="SOURCE_BPG_YN" :allow-editing="false" :visible="false" />
              <DxEditing mode="cell" :allow-updating="!isPopup" startEditAction="dblClick" />
              <DxSelection mode="multiple" show-check-boxes-mode="none" />
              <DxKeyboardNavigation :edit-on-key-press="true" />
            </DxDataGrid>
          </v-col>
        </v-row>
      </v-card>
    </v-col>
  </v-row>
  <v-dialog ref="refReqGD" max-width="1200" v-model="isShowReqGDDialog">
    <v-card v-resize="onResize">
      <v-card-title class="headline primary-gradient white--text py-2">{{
          $t("reqgd_dialog")
        }}</v-card-title>
      <v-card-text class="pa-1">
        <v-container>
          <v-row no-gutters>
            <v-col md="3" class="pa-1">
              <v-card class="pa-1" outlined tile>
                <v-row align="center" justify="space-between" no-gutters>
                  <v-col class="px-1 py-2" md="4">
                    <date-picker :inputValue="modelReqGDSearch.FROM_DT" :label="$t('from_dt')" @returnValue="modelReqGDSearch.FROM_DT = $event"></date-picker>
                  </v-col>
                  <v-col class="px-1 py-2" md="1" align="center"> ~ </v-col>
                  <v-col class="px-1 py-2" md="4">
                    <date-picker :label="$t('to_dt')" @returnValue="modelReqGDSearch.TO_DT = $event"></date-picker>
                  </v-col>
                  <v-col class="px-1 py-2" md="3">
                    <v-btn icon tile :color="currentTheme" :disabled="isProcessing" @click="onClickButton('btnReqGDSearch')">
                      <v-icon>mdi-magnify</v-icon>
                    </v-btn>
                  </v-col>
                </v-row>
                <v-row align="center" justify="space-between" no-gutters>
                  <v-col class="px-1 py-2" md="12">
                    <v-select v-model="modelReqGDSearch.COMPANY" :items="dataList.lstCompany" item-text="CODEDESC" item-value="CODEKEY" :label="$t('company')" placeholder=" " persistent-hint dense hide-details />
                  </v-col>
                </v-row>
                <v-row align="center" justify="space-between" no-gutters>
                  <v-col class="px-1 py-2" md="12">
                    <v-text-field clearable dense hide-details :label="$t('item')" v-model="modelReqGDSearch.ITEM" placeholder=" "></v-text-field>
                  </v-col>
                </v-row>
                <v-row align="center" justify="space-between" no-gutters>
                  <v-col class="px-1 py-2" md="9">
                    <v-text-field clearable dense hide-details :label="$t('partner/no')" v-model="modelReqGDSearch.PARTNER_NO" placeholder=" "></v-text-field>
                  </v-col>
                  <v-col class="px-1 py-2" md="3">
                    <v-checkbox dense hide-details class="mt-0" :color="currentTheme" :label="$t('user')" v-model="modelReqGDSearch.USER_YN"></v-checkbox>
                  </v-col>
                </v-row>
                <v-row align="center" justify="space-between" no-gutters>
                  <v-col class="pa-1" md="12">
                    <DxDataGrid ref="refGrdReqGDSearch" column-resizing-mode="widget" :allow-column-resizing="true" :data-source="dsGrdReqGDSearch" :height="limitHeightGrd3" :row-alternation-enabled="false" :show-borders="true" :show-row-lines="true" :column-auto-width="true" @cell-click="onCellClickGrdReqGDSearch">
                      <DxPaging :enabled="false" />
                      <DxColumn data-field="PK" :visible="false" dataType="number" :allow-editing="false" css-class="cell-align-right" />
                      <DxColumn data-field="STATUS" :caption="$t('grd1_status')" dataType="string" :allow-editing="false" width="80" css-class="cell-align-center" />
                      <DxColumn data-field="SLIP_NO" :caption="$t('grd1_slip_no')" dataType="string" :allow-editing="false" width="100" css-class="cell-align-left" />
                      <DxColumn data-field="REQ_DATE" :caption="$t('grd1_date')" data-type="date" format="yyyy-MM-dd" :allow-editing="false" width="80" css-class="cell-align-center" />
                      <DxColumn data-field="PARTNER_NM" :caption="$t('grd1_partner')" dataType="string" :allow-editing="false" width="120" css-class="cell-align-left" />
                      <DxSelection mode="single" show-check-boxes-mode="none" />
                    </DxDataGrid>
                  </v-col>
                </v-row>
              </v-card>
            </v-col>
            <v-col md="9" class="pa-0">
              <v-card class="pa-2 py-0">
                <v-row align="center" justify="space-between" no-gutters>
                  <v-col class="px-1 py-2" md="4">
                    <v-text-field :label="$t('slip_no')" v-model="modelReqGDMaster.SLIP_NO" placeholder=" " readonly dense hide-details />
                  </v-col>
                  <v-col class="px-1 py-2" md="4">
                    <v-text-field dense hide-details :label="$t('ref_no')" v-model="modelReqGDMaster.REF_NO" readonly placeholder=" " />
                  </v-col>
                  <v-col class="px-1 py-2" md="2">
                    <date-picker :inputValue="modelReqGDMaster.REQ_DT" @returnValue="modelReqGDMaster.REQ_DT = $event" :label="$t('slip_date')" placeholder=" " readonly dense hide-details />
                  </v-col>
                  <v-col class="px-1 py-2" md="2">
                    <v-text-field v-model="modelReqGDMaster.OUT_TYPE" :label="$t('out_type')" placeholder=" " readonly dense hide-details />
                  </v-col>
                </v-row>
                <v-row align="center" justify="space-between" no-gutters>
                  <v-col class="px-1 py-2" md="4">
                    <v-text-field v-model="modelReqGDMaster.DELI_TO_NAME" :label="$t('deli_to')" placeholder=" " readonly dense hide-details />
                  </v-col>
                  <v-col class="px-1 py-2" md="4">
                    <v-text-field v-model="modelReqGDMaster.DELI_LOC" :label="$t('deli_loc')" readonly dense hide-details placeholder=" " />
                  </v-col>
                  <v-col class="px-1 py-2" md="4">
                    <v-text-field v-model="modelReqGDMaster.EMP_NM" :label="$t('emp_nm')" placeholder=" " readonly dense hide-details />
                  </v-col>
                </v-row>
                <v-row align="center" justify="space-between" no-gutters>
                  <v-col class="px-1 py-2" md="2">
                    <v-text-field v-model="modelReqGDMaster.DEST_PORT" :label="$t('dest_port')" placeholder=" " readonly dense hide-details />
                  </v-col>
                  <v-col class="px-1 py-2" md="2">
                    <v-text-field dense hide-details :label="$t('booking_no')" readonly v-model="modelReqGDMaster.BOOKING_NO" placeholder=" " />
                  </v-col>
                  <v-col class="px-1 py-2" md="2">
                    <v-text-field dense hide-details :label="$t('cont_no')" readonly v-model="modelReqGDMaster.CONT_NO" placeholder=" " />
                  </v-col>
                  <v-col class="px-1 py-2" md="2">
                    <v-text-field dense hide-details :label="$t('seal_no')" readonly v-model="modelReqGDMaster.SEAL_NO" placeholder=" " />
                  </v-col>
                  <v-col class="px-1 py-2" md="2">
                    <v-text-field dense hide-details :label="$t('vessel_name')" readonly v-model="modelReqGDMaster.VESSEL_NAME" placeholder=" " />
                  </v-col>
                  <v-col class="px-1 py-2" md="2">
                    <v-text-field dense hide-details :label="$t('closing_time')" readonly v-model="modelReqGDMaster.CLOSING_TIME" placeholder=" " />
                  </v-col>
                </v-row>
                <v-row align="center" justify="space-between" no-gutters>
                  <v-col class="px-1 py-2" md="2">
                    <v-text-field dense hide-details :label="$t('total_amt')" readonly v-model="modelReqGDMaster.TOTAL_AMT" placeholder=" " />
                  </v-col>
                  <v-col class="px-1 py-2" md="2">
                    <v-select :label="$t('ccy')" v-model="modelReqGDMaster.CCY_UNIT" readonly :items="dataList.lstCCY" item-text="CODEDESC" item-value="CODEKEY" placeholder=" " persistent-hint dense hide-details />
                  </v-col>
                  <v-col class="px-1 py-2" md="2">
                    <v-text-field dense hide-details :label="$t('ex_rate')" readonly v-model="modelReqGDMaster.EX_RATE" placeholder=" " />
                  </v-col>
                  <v-col class="px-1 py-2" md="3">
                    <v-row align="center" justify="space-between" no-gutters>
                      <v-col md="6">
                        <date-picker :inputValue="modelReqGDMaster.ETD" @returnValue="modelReqGDMaster.ETD = $event" readonly :label="$t('etd')" placeholder=" " />
                      </v-col>
                      <v-col md="6">
                        <date-picker :inputValue="modelReqGDMaster.ETA" @returnValue="modelReqGDMaster.ETA = $event" readonly :label="$t('eta')" placeholder=" " />
                      </v-col>
                    </v-row>
                  </v-col>
                  <v-col class="px-1 py-2" md="3">
                    <v-text-field dense hide-details :label="$t('description')" readonly v-model="modelReqGDMaster.DESCRIPTION" placeholder=" " />
                  </v-col>
                </v-row>
                <v-row class="pa-0" align="center">
                  <v-col md="1" class="px-1 py-0">
                    <v-btn class="ma-1" v-show="gw_btnShowAllCol.visibled" :disabled="gw_btnShowAllCol.disabled" icon tile color="success" @click="onClickButton('btnShowAllCol')">
                      <v-icon>{{
                            gw_btnShowAllCol.value == false
                              ? "mdi-checkbox-multiple-blank-outline"
                              : "mdi-checkbox-multiple-marked-outline"
                          }}
                      </v-icon>
                    </v-btn>
                  </v-col>
                  <v-col md="1" class="px-1 py-0"> </v-col>
                  <v-col md="2" class="px-1 py-0"> </v-col>
                  <v-col md="2" class="px-1 py-0"> </v-col>
                  <v-col md="6" class="px-1 py-0" align="right">
                    <v-btn icon v-show="gw_btnReqGDSelect.visibled" :disabled="gw_btnReqGDSelect.disabled" tile color="success" @click="onClickButton('btnReqGDSelect')" :title="$t('btn_select_all')">
                      <v-icon>mdi-check</v-icon>
                    </v-btn>
                    <v-btn icon v-show="gw_btnReqGDSelectAll.visibled" :disabled="gw_btnReqGDSelectAll.disabled" tile color="success" @click="onClickButton('btnReqGDSelectAll')" :title="$t('btn_select_all')">
                      <v-icon>mdi-check-all</v-icon>
                    </v-btn>
                  </v-col>
                </v-row>
                <v-row align="center" justify="space-between" no-gutters>
                  <v-col md="12" class="pa-1">
                    <DxDataGrid column-resizing-mode="widget" ref="refGrdReqGDDetail" :allow-column-resizing="true" :column-auto-width="$vuetify.breakpoint.smAndDown" :data-source="dsGrdReqGDDetail" :height="limitHeightGrd4" :no-data-text="$t('no_data', 'common')" :show-borders="true" :show-column-lines="true" :show-row-lines="true">
                      <DxEditing mode="cell" :allow-updating="true" startEditAction="dblClick" />
                      <DxPaging :enabled="false" />
                      <DxSelection mode="multiple" show-check-boxes-mode="none" />
                      <DxKeyboardNavigation :edit-on-key-press="true" />
                      <DxColumn data-field="PK" :visible="false" dataType="number" :allow-editing="false" css-class="cell-align-right" />
                      <DxColumn data-field="SEQ" :allow-editing="false" :caption="$t('seq')" />
                      <DxColumn data-field="REF_NO" :allow-editing="false" :caption="$t('ref_no')" :width="125" />
                      <DxColumn data-field="REQ_ITEM_PK" :visible="false" dataType="number" :allow-editing="false" css-class="cell-align-right" />
                      <DxColumn data-field="REQ_ITEM_CODE" :allow-editing="false" :caption="$t('out_item_code')" data-type="date" :width="90" />
                      <DxColumn data-field="ITEM_BC" :allow-editing="false" :caption="$t('item_bc')" :width="90" />
                      <DxColumn data-field="REQ_ITEM_NAME" :allow-editing="false" :caption="$t('out_item_nm')" :width="200" />
                      <DxColumn data-field="CUST_ITEM_CODE" :visible="false" :allow-editing="false" :caption="$t('cust_item_code')" :width="200" />
                      <DxColumn data-field="CUST_ITEM_NAME" :visible="false" :allow-editing="false" :caption="$t('cust_item_name')" :width="200" />
                      <DxColumn data-field="REQ_QTY" :allow-editing="false" :caption="$t('req_qty')" :width="90" />
                      <DxColumn data-field="REQ_UOM" :allow-editing="false" :caption="$t('req_uom')" :width="90" />
                      <DxColumn data-field="ITEM_QTY" :allow-editing="false" :caption="$t('item_qty')" :width="90" />
                      <DxColumn data-field="ITEM_UOM" :allow-editing="false" :caption="$t('item_uom')" :width="90" />
                      <DxColumn data-field="PALLET_QTY" :allow-editing="false" :caption="$t('pallet_qty')" :width="90" />
                      <DxColumn data-field="UNIT_PRICE" :allow-editing="false" :caption="$t('u_price')" :width="90" :visible="gw_btnShowAllCol.value" />
                      <DxColumn data-field="ITEM_AMT" :allow-editing="false" :caption="$t('item_amt')" :width="90" :visible="gw_btnShowAllCol.value" />
                      <DxColumn data-field="DC_RATE_1" :allow-editing="false" :caption="$t('dc_rate_1')" :width="90" :visible="gw_btnShowAllCol.value" />
                      <DxColumn data-field="DC_AMT_1" :allow-editing="false" :caption="$t('dc_amt_1')" :width="90" :visible="gw_btnShowAllCol.value" />
                      <DxColumn data-field="DC_RATE_2" :allow-editing="false" :caption="$t('dc_rate_2')" :width="90" :visible="gw_btnShowAllCol.value" />
                      <DxColumn data-field="DC_AMT_2" :allow-editing="false" :caption="$t('dc_amt_2')" :width="90" :visible="gw_btnShowAllCol.value" />
                      <DxColumn data-field="DC_RATE_3" :allow-editing="false" :caption="$t('dc_rate_3')" :width="90" :visible="gw_btnShowAllCol.value" />
                      <DxColumn data-field="DC_AMT_3" :allow-editing="false" :caption="$t('dc_amt_3')" :width="90" :visible="gw_btnShowAllCol.value" />
                      <DxColumn data-field="DC_RATE_4" :allow-editing="false" :caption="$t('dc_rate_4')" :width="90" :visible="gw_btnShowAllCol.value4" />
                      <DxColumn data-field="DC_AMT_4" :allow-editing="false" :caption="$t('dc_amt_4')" :width="90" :visible="gw_btnShowAllCol.value" />
                      <DxColumn data-field="DC_AMT_TT" :allow-editing="false" :caption="$t('dc_amt_tt')" :width="90" :visible="gw_btnShowAllCol.value" />
                      <DxColumn data-field="VAT_RATE" :allow-editing="false" :caption="$t('vat_rate')" :width="90" :visible="gw_btnShowAllCol.value" />
                      <DxColumn data-field="VAT_AMT" :allow-editing="false" :caption="$t('vat_amt')" :width="90" :visible="gw_btnShowAllCol.value" />
                      <DxColumn data-field="TOTAL_AMT" :allow-editing="false" :caption="$t('total_amt')" :width="90" :visible="gw_btnShowAllCol.value" />
                      <DxColumn data-field="LOT_NO" :allow-editing="false" :caption="$t('lot_no')" :width="100" />
                      <DxColumn data-field="PO_NO" :allow-editing="false" :caption="$t('po_no')" :width="100" />
                      <DxColumn data-field="GRADE" :allow-editing="false" :caption="$t('grade')" :width="90" />
                      <DxColumn data-field="WH_PK" :visible="false" dataType="number" :allow-editing="false" css-class="cell-align-right" />
                      <DxColumn data-field="WH_NM" :allow-editing="false" :caption="$t('warehouse')" :width="90" />
                      <DxColumn data-field="WHLOC_NM" :allow-editing="false" :caption="$t('whloc')" :width="90" />
                      <DxColumn data-field="DESCRIPTION" :allow-editing="false" :caption="$t('description')" :width="90" />
                      <DxColumn data-field="TLG_GD_REQ_M_PK" :visible="false" dataType="number" :allow-editing="false" css-class="cell-align-right" />
                      <DxColumn data-field="TLG_SA_SALEORDER_D_PK" :visible="false" dataType="number" :allow-editing="false" css-class="cell-align-right" />
                      <DxColumn data-field="TABLE_NAME" :visible="false" dataType="string" :allow-editing="false" css-class="cell-align-right" />
                      <DxColumn data-field="TLG_CO_SALEORDER_D_PK" :visible="false" dataType="number" :allow-editing="false" css-class="cell-align-right" />
                      <DxColumn data-field="TLG_SA_SALEORDER_M_PK" :visible="false" dataType="number" :allow-editing="false" css-class="cell-align-right" />
                      <DxColumn data-field="TLG_IN_WHLOC_PK" :visible="false" dataType="number" :allow-editing="false" css-class="cell-align-right" />
                      <DxColumn data-field="SOURCE_BPG_YN" :visible="false" dataType="string" :allow-editing="false" css-class="cell-align-right" />
                      <DxColumn data-field="ATT_1" :allow-editing="false" :caption="$t('att_1')" :width="120" />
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
  <warehouse-location-dialog ref="refWHLoc" @callBackData="callBackLocation"></warehouse-location-dialog>
  <warehouse-dialog ref="refWarehouse" @callBackData="callBackWarehouse"></warehouse-dialog>
  <partner-dialog ref="refPartnerDialog" @callBackData="callBackPartner"></partner-dialog>
  <!-- <logistic-code-dialog
      ref="refLogisticCode"
      @callBackData="callBackLogisticCode"
    ></logistic-code-dialog> -->
  <confirm-dialog ref="confirmDialog" @onConfirm="onClickButton('btnAgreeCF')"></confirm-dialog>
  <alert-dialog ref="alertDialog"></alert-dialog>
  <currentStockDialog ref="refCurrentStockDialog" @callBackData="callBackCurrentStock"></currentStockDialog>
</v-container>
</template>

<script>
import CellGridTextField from "@/components/table/CellGridTextField";
import CellGridSelect from "@/components/table/CellGridSelect";
import CellGridCheckbox from "@/components/table/CellGridCheckbox";
import CellGridDatePicker from "@/components/table/CellGridDatePicker";
import ConfirmDialog from "@/components/dialog/ConfirmDialog";
import AlertDialog from "@/components/dialog/AlertDialog";
import WarehouseDialog from "@/components/dialog/WarehouseDialog";
import WarehouseLocationDialog from "@/components/dialog/WarehouseLocationDialog";
import PartnerDialog from "@/components/dialog/PartnerDialog";
import DatePicker from "@/components/control/DatePicker";
import currentStockDialog from "@/components/dialog/CurrentStockDialog";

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
    WarehouseDialog,
    WarehouseLocationDialog,
    PartnerDialog,
    "date-picker": DatePicker,
    currentStockDialog,
  },
  data: () => ({
    dataList: {
      lstCompany: [],
      lstWH: [],
      lstSlipType: [],
      lstCCY: [],
      lstRtnType: [],
    },

    model_Left: {
      v_FromDt: "",
      v_ToDt: "",
      v_Company: "",
      v_WH: "",
      v_item: "",
      v_slip_no: "",
      v_user_yn: true,
    },

    modelMaster: { ACTION: "", PK: "", SLIP_NO: "", SLIP_DT: "", INPUT_DT: "", INPUT_HOUR: "", STATUS: "", REF_NO: "", CHARGER_PK: "", CHARGER_NM: "", END_USER_PK: "", END_USER_NM: "", CUST_PK: "", PARTNER_NM: "", DELI_LOC_PK: "", DELI_LOC_NM: "", ITEM_AMOUNT: 0, TAX_AMT: 0, TOTAL_AMT: 0, CCY: "", EX_RATE: 1, DESCRIPTION: "", DESC_AR: "", LOCAL_DESC_AR: "", SLIP_TYPE: "", OUT_WH_PK: "", BOOKING_NO: "", CONT_NO: "", SEAL_NO: "", CLOSING_TIME: "", VESSEL_NAME: "", DEST_PORT: "", ETD: "", ETA: "", AR_VOUCHER: "", TCO_COMPANY_PK: "", ITEM_AMT: 0, TOTAL_OUT_QTY: 0, },

    modelReqGDSearch: {
      FROM_DT: "",
      TO_DT: "",
      PARTNER_NO: "",
      ITEM: "",
      USER_YN: "Y",
      COMPANY: "",
    },

    modelReqGDMaster: { PK: "", REQ_DT: "", SLIP_NO: "", STATUS: "", BOOKING_NO: "", VESSEL_NAME: "", CONT_NO: "", SEAL_NO: "", CLOSING_TIME: "", DELI_TO_PK: "", DELI_TO_NAME: "", DELI_LOC_PK: "", DELI_LOC: "", ETD: "", ETA: "", DESCRIPTION: "", OUT_TYPE: "", DEST_PORT: "", EMP_PK: "", EMP_NM: "", TOTAL_AMT: 0, CCY_UNIT: "", EX_RATE: 1, TCO_COMPANY_PK: "", },

    FROM_HOUR: "",
    TO_HOUR: "",
    DAYS: "",

    isAutoCal: true,
    isShowLeft: true,
    isPopup: false,
    dsGrdReqGDSearch: [],

    dsGrdReqGDDetail: [],
    dataGrid1: [],

    dsGrdDetail: [],

    visibleDetail: { REQ_ITEM_CD: false, REQ_ITEM_NM: false, REQ_QTY: false, REQ_UOM: false, UNIT_PRICE: false, ITEM_AMT: false, VAT_RATE: false, VAT_AMT: false, TOTAL_AMT: false, DC_RATE_1: false, DC_RATE_2: false, DC_RATE_3: false, DC_RATE_4: false, DC_AMT_1: false, DC_AMT_2: false, DC_AMT_3: false, DC_AMT_4: false, DC_AMT_TT: false, },

    objClick: "",

    isShowReqGDDialog: false,

    gw_btnSubmit: {
      disabled: false,
      visibled: false
    },
    gw_btnSave: {
      disabled: false,
      visibled: true
    },
    gw_btnDelete: {
      disabled: false,
      visibled: false
    },
    gw_btnDeleteDetail: {
      disabled: false,
      visibled: true
    },
    gw_btnSaveDetail: {
      disabled: false,
      visibled: true
    },
    gw_btnGDReq: {
      disabled: false,
      visibled: true
    },
    gw_btnShowAllCol: {
      disabled: false,
      visibled: true,
      value: false
    },
    gw_btnReqGDSelect: {
      disabled: false,
      visibled: true
    },
    gw_btnReqGDSelectAll: {
      disabled: false,
      visibled: true
    },
    cellDblClickGrdDetail: {},
    objInvoice_M: null,
    objInvoice_D: null,
  }),
  created() {
    /*TODO: */
  },
  watch: {},
  mounted() {
    /*TODO: */
    let today = new Date();
    this.modelReqGDSearch.FROM_DT = this._plusdate(today, "", "d", -7);
    this.model_Left.v_FromDt = this._formatYYYYMM(today, "-") + "-01";
    this.model_Left.v_ToDt = this._CurrentDate("-");
    this.modelMaster.CHARGER_PK = this.user.THR_ABEMP_PK;
    this.modelMaster.CHARGER_NM = this.user.USER_NAME;
    this.modelMaster.SLIP_DT = this._CurrentDate("-");
    this.modelMaster.INPUT_DT = this._CurrentDate("-");
    this.modelMaster.INPUT_HOUR =
      (today.getHours() < 10 ? "0" + today.getHours() : today.getHours()) +
      ":" +
      (today.getMinutes() < 10 ? "0" + today.getMinutes() : today.getMinutes());
    this.modelMaster.ETD = this._CurrentDate("-");
    this.modelMaster.ETA = this._CurrentDate("-");
    this.modelMaster.TCO_COMPANY_PK = this.user.TCO_COMPANY_PK;

    this.LG_LST_5010020(["COMPANY", "", this.user.PK]);
    this.LG_LST_5010020(["CCY", this.model_Left.v_Company, this.user.PK]);
    this.LG_LST_5010020(["SLIP_TYPE", this.model_Left.v_Company, this.user.PK]);
    this.LG_LST_5010020(["DEST_PORT", this.model_Left.v_Company, this.user.PK]);
    this.LG_LST_5010020(["LGIN0310", this.model_Left.v_Company, this.user.PK]);
  },
  computed: {
    user() {
      return this.$store.getters["auth/user"];
    },
    limitHeightGrd1() {
      return this.windowHeight - 340;
    },
    limitHeightGrd2() {
      return this.windowHeight - 495;
    },
    limitHeightGrd3() {
      return this.windowHeight - 350;
    },
    limitHeightGrd4() {
      return this.windowHeight - 380;
    },
  },
  methods: {
    async onReport(){
      try {
        this._ExcelSaveAs(
          await this.$axios.$get("/dso/makereport", {
            responseType: "blob",
            params: {
              template: "report/50/10/rpt_5010020_01.xlsx",
              excel: JSON.stringify([{
                sheet: 1,
                insertRange: [{
                    range: "A1:H3",
                    proc: "LG_RPT_BASIC_INFO_3",
                    params: [this.user.USER_ID, this.user.TCO_COMPANY_PK],
                  },
                  {
                    range: "A4:J10",
                    proc: "LG_RPT_5010020_1_NOCACHE",
                    params: [this.modelMaster.PK],
                  },
                  {
                    range: "G13:I15",
                    proc: "LG_RPT_5010020_3_NOCACHE",
                    params: [this.modelMaster.PK],
                  },
                ],
                insertRows: [{
                  startRow: 12,
                  proc: "LG_RPT_5010020_2_NOCACHE",
                  params: [this.modelMaster.PK],
                }, ],
              }, ]),
              convert: 'xlsx',
            },
          }),
          'g_d_report_' + this.modelMaster.SLIP_NO.toString() + '.xlsx'
          // 'rpt_5010020_01.xlsx'
        );
      } catch (e) {
        console.log('e ', e);
        this.showNotification("danger", this.$t("fail_to_export_report"), "", 4000);
      }
    },
    /***********************************************************************/
            clone(obj) {
                  if (null == obj || "object" != typeof obj) return obj;
                  var copy = obj.constructor();
                  for (var attr in obj) {
                      if (obj.hasOwnProperty(attr)) copy[attr] = obj[attr];
                  }
                  return copy;
            },
           //---------------------------------------------------------
            safeXMLValue(value) {
                let s = value.toString();
                //s = s.replace(/&/g, ' ');
                /*	s = s.replace('/\&/g', '&amp;');
                      s = s.replace('/\"/g', '&quot;');
                      s = s.replace('/</g', '&lt;');
                      s = s.replace('/>/g', '&gt;');
                      */
                return s;
            },
            //---------------------------------------------------------
            initobjInvoice_M() {
                                this.objInvoice_M = {
                                        Inv:
                                          {
                                              Invoice:
                                              {
                                                  INVNO: "",
                                                  CONT_NO: "",
                                                  INTERFACE_STATUS: "",
                                                  KII_SOLD_TO_PK: "",
                                                  KII_SOLD_TO_ID: "",
                                                  KII_SOLD_TO_NAME: "",
                                                  END_USER_PK: "",
                                                  END_USER_CODE: "",
                                                  END_USER_NAME: "",
                                                  PRICE_TYPE: "",
                                                  PAY_TERM: "",
                                                  B_L_NO: "",
                                                  CONT_TYPE: "",
                                                  ON_BOARD_DATE: "",
                                                  CONTRACT_NO: "",
                                                  SEAL_NO: "",
                                                  ETD: "",
                                                  ETA: "",
                                                  EX_PORT_CODE: "",
                                                  EX_PORT_NAME: "",
                                                  DEST_PORT_CODE: "",
                                                  DEST_PORT_NAME: "",
                                                  INPUT_DATE_G_D_ENTRY: ""
                                              }     
                                          } 
                                    };
             },
            //---------------------------------------------------------
            initobjInvoice_D() {
                this.objInvoice_D = {
                                  ITEM:
                                  { 
                                    INVNO: "",
                                    CONT_NO: "",
                                    ITEM_PK: "",
                                    ITEM_CODE: "",
                                    ROLL_NO: "",
                                    OUT_UOM: "",
                                    OUT_QTY: "",
                                    UNIT_PRICE:"",
                                    TR_CCY: "",
                                    EX_RATE: "" ,
                                    SLIP_NO_SO: "",
                                    SLIP_NO_GD: ""		
                                    
                                  }
                            };
            },
            //----------------------------------------------------------
            objectToXml(obj) {
                let xml = "";
                for (let prop in obj) {
                    if (!obj.hasOwnProperty(prop)) {
                        continue;
                    }
                    if (obj[prop] == undefined) continue;
                    xml += "<" + prop + ">";
          
                    if (typeof obj[prop] == "object")
                        xml += this.objectToXml(new Object(obj[prop]));
                    else xml += obj[prop];
                    xml += "</" + prop + ">";
                }

                return xml;
           },
           //------------------------------------------------------------
           handleReturnedCode(data) {},
           //------------------------------------------------------------
          convertHtmlCode(sText) {
              if (sText != null || sText == "") {
                  return this.replaceAllExt(this.replaceAllExt(sText, "&", "&#38;"), '"', "&#34;");
              } else {
                  return "";
              }
          },
          //--------------------------------------------------------------
          replaceAllExt(strOgr, search, replacement) {
              var target = strOgr.toString();
              return target.replace(new RegExp(search, "g"), replacement);
          },
          /************************************************************** */
          async OnInterface() 
          {
            console.log('VO OnInterface' + xmlStr);
            let xmlStr = "";
            let xmlPro = "";
            let arg_XmlStr = "";
            var soapRequest = '<soapenv:Envelope xmlns:soapenv="http://schemas.xmlsoap.org/soap/envelope/" xmlns:inf="http://grpeccotc.esp.com/infkib"> ' +
              '<soapenv:Header/> ' +
              '<soapenv:Body> ' +
              '  <inf:MT_GRPOTC0320_Con> ' +
              '	<Header> ' +
              '     <zInterfaceId/> ' +
                      '     <zConSysId/>' +
              '     <zProSysId/>' +
              '     <zUserId/> ' +
                      '     <zPiUser/> ' +
                      '     <zTimeId/> ' +
                      '       </Header> ' +
                      '        <Body> ' ;

            this.initobjInvoice_M();
            this.objInvoice_M.Inv.Invoice.INVNO =  this.convertHtmlCode("2305KIBMKHKRK10_4" ); //txtCInvNo.text ;	
            this.objInvoice_M.Inv.Invoice.CONT_NO = this.convertHtmlCode(this.modelMaster.CONT_NO) ;		
            this.objInvoice_M.Inv.Invoice.INTERFACE_STATUS = "C" ;	
            this.objInvoice_M.Inv.Invoice.KII_SOLD_TO_PK =  this.convertHtmlCode(this.modelMaster.CUST_PK) ;//	txtCustomerPK.text;
            this.objInvoice_M.Inv.Invoice.KII_SOLD_TO_ID = "KOLON INC";// 	txtCustomer_ID.text;
            this.objInvoice_M.Inv.Invoice.KII_SOLD_TO_NAME = this.convertHtmlCode(this.modelMaster.PARTNER_NM); // 	txtCustomerName.text;
            this.objInvoice_M.Inv.Invoice.END_USER_PK = this.convertHtmlCode(this.modelMaster.END_USER_PK); //"605";//	txtEndUserPK.text;
            this.objInvoice_M.Inv.Invoice.END_USER_CODE =  "KOLON INC";//txtEndUser_ID.text;
            this.objInvoice_M.Inv.Invoice.END_USER_NAME = this.convertHtmlCode(this.modelMaster.END_USER_NM);  // "KOLON INDUSTRIES, INC";//txtEndUserName.text;
            this.objInvoice_M.Inv.Invoice.PRICE_TYPE = "CIF";
            this.objInvoice_M.Inv.Invoice.PAY_TERM = "PAY 30 DAYS AFTER RECEIVE";
            this.objInvoice_M.Inv.Invoice.B_L_NO = "";
            this.objInvoice_M.Inv.Invoice.CONT_TYPE = "";
            this.objInvoice_M.Inv.Invoice.ON_BOARD_DATE = "";
            this.objInvoice_M.Inv.Invoice.CONTRACT_NO = "KIB/KHKRK-09MAY23";
            this.objInvoice_M.Inv.Invoice.SEAL_NO = "DJS201961" ; //txtSealNo.text;
            this.objInvoice_M.Inv.Invoice.ETD = "20230517" ;
            this.objInvoice_M.Inv.Invoice.ETA = "20230517" ;
            this.objInvoice_M.Inv.Invoice.EX_PORT_CODE = "10" ;
            this.objInvoice_M.Inv.Invoice.EX_PORT_NAME = "HO CHI MINH" ;
            this.objInvoice_M.Inv.Invoice.DEST_PORT_CODE = "12" ;
            this.objInvoice_M.Inv.Invoice.DEST_PORT_NAME = "KRPUS (BUSAN, S.KOREA)" ;
            this.objInvoice_M.Inv.Invoice.INPUT_DATE_G_D_ENTRY = "20230509" ;
            let tp = this.objectToXml(this.objInvoice_M);
                tp = this.safeXMLValue(tp);
                tp=tp.replace("</Inv>","");
                tp=tp.replace("<Inv>","");
                tp=tp.replace("<Invoice>","<HEADER>");
                  tp=tp.replace("</Invoice>","");
             
             //   console.log(xmlStr);
            this.initobjInvoice_D();
              for (let i = 0; i < this.dsGrdDetail.length; i++)
              {
                  this.objInvoice_D.ITEM.INVNO        =  this.convertHtmlCode("2305KIBMKHKRK10_4" );;
                  this.objInvoice_D.ITEM.CONT_NO      =  this.convertHtmlCode(this.modelMaster.CONT_NO) ;	
                  this.objInvoice_D.ITEM.ITEM_PK      =  this.convertHtmlCode(this.dsGrdDetail[i].OUT_ITEM_PK);
                  this.objInvoice_D.ITEM.ITEM_CODE    =  this.convertHtmlCode(this.dsGrdDetail[i].OUT_ITEM_CD);
                  this.objInvoice_D.ITEM.ROLL_NO      =  this.convertHtmlCode(this.dsGrdDetail[i].PK);
                  this.objInvoice_D.ITEM.OUT_UOM      =  this.convertHtmlCode(this.dsGrdDetail[i].OUT_UOM);
                  this.objInvoice_D.ITEM.OUT_QTY      =  this.convertHtmlCode(this.dsGrdDetail[i].OUT_QTY);
                  this.objInvoice_D.ITEM.UNIT_PRICE   =  this.convertHtmlCode(this.dsGrdDetail[i].UNIT_PRICE);
                  this.objInvoice_D.ITEM.TR_CCY       =  this.convertHtmlCode(this.modelMaster.CCY);
                  this.objInvoice_D.ITEM.EX_RATE      =  this.convertHtmlCode(this.modelMaster.EX_RATE);
                  this.objInvoice_D.ITEM.SLIP_NO_SO   =  this.convertHtmlCode(this.modelMaster.PK);
                  this.objInvoice_D.ITEM.SLIP_NO_GD   =  this.convertHtmlCode(this.modelMaster.SLIP_NO);
                  xmlPro = xmlPro + this.objectToXml(this.objInvoice_D);
                  //xmlPro=xmlPro.replace("</ITEM>","</HEADER>");
                 // xmlPro=xmlPro.replace("<ITEM>","<HEADER>");
              }
           
              xmlPro = this.safeXMLValue(xmlPro);
              xmlStr=xmlStr+tp;
		            xmlStr=  soapRequest + xmlStr ;
           
              xmlStr = xmlStr + xmlPro;
              xmlStr = xmlStr + "</HEADER>"; 
              xmlStr = xmlStr + "</Body>"; 
              xmlStr = xmlStr + '</inf:MT_GRPOTC0320_Con>' +
              '</soapenv:Body>' +
            '</soapenv:Envelope>';
              console.log(xmlStr);
              arg_XmlStr =  xmlStr ;
            //return;
            const res = await this.$axios.$post("wsdl/sap", { xml_str:arg_XmlStr,url:'http://infheaidrdb01.kolon.com:50000/XISOAPAdapter/MessageServlet?senderParty=&senderService=INF_KIB_DEV&receiverParty=&receiverService=&interface=SI_GRPOTC0320_SO&interfaceNamespace=http://grpeccotc.esp.com/infkib' });
            if(res.success){
               this.showNotification('success', 'Interfce ok', "");
               this.UpdateInfStatus();
            }else{
              this.showNotification('danger', 'Interfce error', res.status);
            }          
        },
        //--------------------------------------------
        async UpdateInfStatus() {
            const dso = {
                type: "process",
                updpro: "LG_UPD_5010120_RESULT",
                para: [this.modelMaster.PK,
                ],
            };
            await this._dsoCall(dso, "process", true);
            //this.onSearch();
        },

    /***********************************************************/
    resetInputData() {
      this.modelMaster = {
        ACTION: "",
        PK: "",
        SLIP_NO: "",
        SLIP_DT: "",
        REF_NO: "",
        CHARGER_NM: this.user.USER_NAME,
        PL_PK: "",
        DESCRIPTION: "",
        TCO_COMPANY_PK: "",
        DELI_WH_PK: "",
        TOTAL_AMT: 0,
        TAX_AMT: 0,
        CCY: "",
        EX_RATE: 1,
        STATUS: "",
        PARTNER_NM: "",
        TCO_BUSPARTNER_PK: "",
        CHARGER_PK: this.user.THR_ABEMP_PK,
      };

      let today = new Date();
      this.modelMaster.SLIP_DT = this._CurrentDate("-");
      this.modelMaster.INPUT_DT = this._CurrentDate("-");
      this.modelMaster.INPUT_HOUR =
        (today.getHours() < 10 ? "0" + today.getHours() : today.getHours()) +
        ":" +
        (today.getMinutes() < 10 ?
          "0" + today.getMinutes() :
          today.getMinutes());
      this.modelMaster.ETD = this._CurrentDate("-");
      this.modelMaster.ETA = this._CurrentDate("-");
      this.modelMaster.SLIP_TYPE =
        this.dataList.lstSlipType.length > 0 ?
        this.dataList.lstSlipType[0].CODEKEY :
        "";
      this.modelMaster.CCY =
        this.dataList.lstCCY.length > 0 ? this.dataList.lstCCY[0].CODEKEY : "";
      this.modelMaster.TCO_COMPANY_PK = this.user.TCO_COMPANY_PK;
      this.dsGrdDetail = [];

      this.gw_btnSubmit.visibled = false;
      this.gw_btnSave.visibled = true;
      this.gw_btnDelete.visibled = false;
      this.gw_btnSaveDetail.visibled = true;
      this.gw_btnDeleteDetail.visibled = true;
    },
    onClickButton(obj) {
      switch (obj) {
        case "btnSearch":
          this.$refs.grdSearch.instance.deselectAll();
          this.DSO_GRD_5010020([
            this.model_Left.v_FromDt.replace(/-/g, ""),
            this.model_Left.v_ToDt.replace(/-/g, ""),
            this.model_Left.v_slip_no,
            this.model_Left.v_item,
            this.user.THR_ABEMP_PK,
            this.model_Left.v_user_yn ? "Y" : "N",
            this.model_Left.v_WH,
            this.model_Left.v_Company,
            this.user.PK,
          ]);
          break;
        case "btnAddNew":
          this.resetInputData();
          this.modelMaster.ACTION = "INSERT";
          break;
        case "btnSave":
            if (this.onValidate()) {
              this.objClick = "btnSave";
              this.$refs.confirmDialog.showConfirm(this.$t("do_you_want_save"));
            }
          break;
        case "btnDelete":
          this.objClick = "btnDelete";
          this.$refs.confirmDialog.showConfirm(
            this.$t("do_you_want_delete"),
            "warning"
          );
          break;
        case "btnSubmit":
          this.objClick = "btnSubmit";
          this.$refs.confirmDialog.showConfirm(this.$t("do_you_want_submit"));
          break;
        case "btnPrint":
          this.objClick = "btnPrint";
          this.onReport();
          break;
        case "btnDeleteDetail":
          this.objClick = "btnDeleteDetail";
          this.$refs.confirmDialog.showConfirm(
            this.$t("do_you_want_delete"),
            "warning"
          );
          break;
        case "btnStock":
          this.$refs.refCurrentStockDialog.dialogIsShow = true;
          this.$refs.refCurrentStockDialog.gw_Wh.value =
            this.modelMaster.OUT_WH_PK;
          this.$refs.refCurrentStockDialog.gw_Wh.disabled = false;
          this.$refs.refCurrentStockDialog.gw_StockDate.disabled = true;
          this.$refs.refCurrentStockDialog.dsGrdSearch = [];
          this.$refs.refCurrentStockDialog.dsGrdDetail = [];
          break;
        case "btnReqGD":
          this.isShowReqGDDialog = true;
          break;
        case "btnSaveDetail":
          this.objClick = "btnSaveDetail";
          this.$refs.confirmDialog.showConfirm(this.$t("do_you_want_save"));
          break;
        case "btnAgreeCF":
          if (this.objClick == "btnSave") {
            if (this.modelMaster.PK == "") {
              this.modelMaster.ACTION = "INSERT";
              this.modelMaster._rowstatus = "INSERT";
            } else {
              this.modelMaster.ACTION = "UPDATE";
              this.modelMaster._rowstatus = "UPDATE";
            }
            this.DSO_LG_5010020_1("update");
          } else if (this.objClick == "btnDelete") {
            this.modelMaster.ACTION = "DELETE";
            this.modelMaster._rowstatus = "DELETE";
            this.DSO_LG_5010020_1("update");
          } else if (this.objClick == "btnSaveDetail") {
            if (this.modelMaster.PK == "") {
              this.objClick = "btnSave";
              this.onClickButton("btnAgreeCF");
            } else {
              this.DSO_LG_5010020_2();
            }
          } else if (this.objClick == "btnSubmit") {
            this.LG_PRO_5010020("update");
          } else if (this.objClick == "btnDeleteDetail") {
            let arrRowSelected =
              this.$refs.grdDetail.instance.getSelectedRowsData();
            let isUpdate = false;
            for (let i = 0; i < arrRowSelected.length; i++) {
              if (this._hasValue(arrRowSelected[i].PK)) {
                let arrIdx = this.dsGrdDetail.findIndex(
                  (e) => e.PK == arrRowSelected[i].PK
                );
                this.dsGrdDetail[arrIdx]._rowstatus = "DELETE";
                isUpdate = true;
              } else {
                let arrIdx = this.dsGrdDetail.findIndex(
                  (e) => e.RowID == arrRowSelected[i].RowID
                );
                this.dsGrdDetail.splice(arrIdx, 1);
              }
            }
            if (isUpdate) {
              this.DSO_LG_5010020_2();
            }
          }
          break;
        case "btnShowAllCol":
          this.gw_btnShowAllCol.value = !this.gw_btnShowAllCol.value;
          break;
        case "btnReqGDSearch":
          this.DSO_GRD_5010020_POP_REQGD("select");
          break;
        case "btnReqGDSelectAll":
          this.isShowReqGDDialog = false;
          if (this.modelMaster.REF_NO == "") {
            this.modelMaster.REF_NO = this.modelReqGDMaster.SLIP_NO;
          }
          if (this.modelMaster.CUST_PK == "") {
            this.modelMaster.CUST_PK = this.modelReqGDMaster.DELI_TO_PK;
            this.modelMaster.PARTNER_NM = this.modelReqGDMaster.DELI_TO_NAME;
          }
          if (this.modelMaster.DELI_LOC_PK == "") {
            this.modelMaster.DELI_LOC_PK = this.modelReqGDMaster.DELI_LOC_PK;
            this.modelMaster.DELI_LOC_NM = this.modelReqGDMaster.DELI_LOC_NM;
          }
          if (this.modelMaster.DEST_PORT == "") {
            this.modelMaster.DEST_PORT = this.modelReqGDMaster.DEST_PORT;
          }
          if (this.modelMaster.CCY == "") {
            this.modelMaster.CCY = this.modelReqGDMaster.CCY_UNIT;
          }
          if (this.modelMaster.VESSEL_NAME == "") {
            this.modelMaster.VESSEL_NAME = this.modelReqGDMaster.VESSEL_NAME;
          }
          if (this.modelMaster.CLOSING_TIME == "") {
            this.modelMaster.CLOSING_TIME = this.modelReqGDMaster.CLOSING_TIME;
          }
          if (this.modelMaster.CONT_NO == "") {
            this.modelMaster.CONT_NO = this.modelReqGDMaster.CONT_NO;
          }
          if (this.modelMaster.BOOKING_NO == "") {
            this.modelMaster.BOOKING_NO = this.modelReqGDMaster.BOOKING_NO;
          }
          if (this.modelMaster.SEAL_NO == "") {
            this.modelMaster.SEAL_NO = this.modelReqGDMaster.SEAL_NO;
          }

          this.getItemFromReqGD(this.dsGrdReqGDDetail);
          break;
        case "btnReqGDSelect":
          this.isShowReqGDDialog = false;

          if (this.modelMaster.REF_NO == "") {
            this.modelMaster.REF_NO = this.modelReqGDMaster.SLIP_NO;
          }
          if (this.modelMaster.CUST_PK == "") {
            this.modelMaster.CUST_PK = this.modelReqGDMaster.DELI_TO_PK;
            this.modelMaster.PARTNER_NM = this.modelReqGDMaster.DELI_TO_NAME;
          }
          if (this.modelMaster.DELI_LOC_PK == "") {
            this.modelMaster.DELI_LOC_PK = this.modelReqGDMaster.DELI_LOC_PK;
            this.modelMaster.DELI_LOC_NM = this.modelReqGDMaster.DELI_LOC_NM;
          }
          if (this.modelMaster.DEST_PORT == "") {
            this.modelMaster.DEST_PORT = this.modelReqGDMaster.DEST_PORT;
          }
          if (this.modelMaster.CCY == "") {
            this.modelMaster.CCY = this.modelReqGDMaster.CCY_UNIT;
          }
          if (this.modelMaster.VESSEL_NAME == "") {
            this.modelMaster.VESSEL_NAME = this.modelReqGDMaster.VESSEL_NAME;
          }
          if (this.modelMaster.CLOSING_TIME == "") {
            this.modelMaster.CLOSING_TIME = this.modelReqGDMaster.CLOSING_TIME;
          }
          if (this.modelMaster.CONT_NO == "") {
            this.modelMaster.CONT_NO = this.modelReqGDMaster.CONT_NO;
          }
          if (this.modelMaster.BOOKING_NO == "") {
            this.modelMaster.BOOKING_NO = this.modelReqGDMaster.BOOKING_NO;
          }
          if (this.modelMaster.SEAL_NO == "") {
            this.modelMaster.SEAL_NO = this.modelReqGDMaster.SEAL_NO;
          }

          var _objData = [];
          var arrRowSelected =
            this.$refs.refGrdReqGDDetail.instance.getSelectedRowsData();
          for (let i = 0; i < arrRowSelected.length; i++) {
            _objData.push(arrRowSelected[i]);
          }
          this.getItemFromReqGD(_objData);
          break;
      }
    },
    onClickLabel(obj) {
      if (this.isPopup) return;

      switch (obj) {
        case "DELI_TO":
          this.objClick = "DELI_TO";
          this.$refs.refPartnerDialog.dialogIsShow = true;
          break;
        case "SLIP_TYPE":
          this.objClick = "SLIP_TYPE";
          this.$refs.refLogisticCode.dialogIsShow = true;
          this.$refs.refLogisticCode.gw_GroupCode.value = "LGIN0308";
          break;
        case "DELI_WH_PK":
          this.objClick = "DELI_WH_PK";
          this.$refs.refWarehouse.dialogIsShow = true;
          this.objClick = "DELI_WH_PK";
          break;
        case "DEST_PORT":
          this.objClick = "DEST_PORT";
          this.$refs.refLogisticCode.dialogIsShow = true;
          this.$refs.refLogisticCode.gw_GroupCode.value = "IEBS0021";
          break;
        case "GD_TYPE":
          this.objClick = "GD_TYPE";
          this.$refs.refLogisticCode.dialogIsShow = true;
          this.$refs.refLogisticCode.gw_GroupCode.value = "LGSA0720";
          break;
        case "DELI_LOC":
          this.showNotification(
            "warning",
            "Information",
            "Popup not yet finish!"
          );
          break;
        case "END_USER":
          this.objClick = "END_USER";
          this.$refs.refPartnerDialog.dialogIsShow = true;
          break;
      }
    },
    onChangeField(obj) {
      switch (obj) {
        case "lstCompanySearch":
          this.LG_LST_5010020([
            "WAREHOUSE",
            this.model_Left.v_Company,
            this.user.PK,
          ]);
          break;
      }
    },
    onCellClickGrd1(_event) {
      if (_event.data) {
        this.modelMaster.PK = _event.data.PK;
        this.DSO_LG_5010020_1("select");
        this.DSO_LG_5010020_2("select");
      }
    },
    onCellClickGrdReqGDSearch(_event) {
      if (_event.data) {
        this.modelReqGDMaster.PK = _event.data.PK;
        this.DSO_GRD_5010020_POP_REQGD_1("select");
        this.DSO_GRD_5010020_POP_REQGD_2("select");
      }
    },
    onCellDblClickGrd2(_event) {
      switch (_event.column.dataField) {
        case "DELI_WH":
          this.$refs.refWarehouse.dialogIsShow = true;
          this.objClick = "GrdDetail_Cell_DELI_WH";
          this.cellDblClickGrdDetail = _event;
          break;
        case "WHLOC_NM":
          this.$refs.refWHLoc.dialogIsShow = true;
          this.$refs.refWHLoc.gw_WarehousePK.value = this._hasValue(
              _event.data.DELI_WH_PK
            ) ?
            _event.data.DELI_WH_PK :
            this.modelMaster.DELI_WH_PK;
          this.objClick = "GrdDetail_Cell_WHLOC";
          this.cellDblClickGrdDetail = _event;
          break;
        case "ITEM_CD":
          break;
        case "ITEM_NM":
          break;
      }
    },
    onCellPrepared(e) {
      if (!this.isPopup) {
        if (e.rowType == "data" && e.column.dataField == "RETURN_QTY") {
          let colorEnableEdit =
            this.modelMaster.STATUS == "APPROVED" ? "" : "#E6EE9C";
          //this.$refs.grdDetail.instance.getCellElement(e.rowIndex,"EX_QTY").style.backgroundColor = colorEnableEdit;
          e.cellElement.style.backgroundColor = colorEnableEdit;
        }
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

    getItemFromReqGD(objData) {
      if (objData) {
        objData.forEach((item) => {
          debugger;
          let insertRow = {};
          insertRow.PK = "";
          insertRow.TLG_GD_OUTGO_M_PK = this.modelMaster.PK;
          insertRow.SEQ = this.dsGrdDetail.length + 1;
          insertRow.REF_NO = item.REF_NO;
          insertRow.REQ_ITEM_PK = item.REQ_ITEM_PK;
          insertRow.REQ_ITEM_CD = item.REQ_ITEM_CODE;
          insertRow.REQ_ITEM_NM = item.REQ_ITEM_NAME;
          insertRow.TOTAL_BC = item.ITEM_BC;
          insertRow.OUT_ITEM_PK = item.REQ_ITEM_PK;
          insertRow.OUT_ITEM_CD = item.REQ_ITEM_CODE;
          insertRow.OUT_ITEM_NM = item.REQ_ITEM_NAME;
          insertRow.CUST_ITEM_CODE = item.CUST_ITEM_CODE;
          insertRow.CUST_ITEM_NAME = item.CUST_ITEM_NAME;
          insertRow.REQ_QTY = item.REQ_QTY;
          insertRow.REQ_UOM = item.REQ_UOM;
          insertRow.OUT_QTY = item.REQ_QTY;
          insertRow.OUT_UOM = item.REQ_UOM;
          insertRow.PALLET_QTY = item.PALLET_QTY;
          insertRow.UNIT_PRICE = item.UNIT_PRICE;
          insertRow.ITEM_AMT = item.ITEM_AMT;
          insertRow.DC_RATE_1 = item.DC_RATE_1;
          insertRow.DC_AMT_1 = item.DC_AMT_1;
          insertRow.DC_RATE_2 = item.DC_RATE_2;
          insertRow.DC_AMT_2 = item.DC_AMT_2;
          insertRow.DC_RATE_3 = item.DC_RATE_3;
          insertRow.DC_AMT_3 = item.DC_AMT_3;
          insertRow.DC_RATE_4 = item.DC_RATE_4;
          insertRow.DC_AMT_4 = item.DC_AMT_4;
          insertRow.DC_AMT_TT = item.DC_AMT_TT;
          insertRow.VAT_RATE = item.VAT_RATE;
          insertRow.VAT_AMT = item.VAT_AMT;
          insertRow.TOTAL_AMT = item.TOTAL_AMT;
          insertRow.LOT_NO = item.LOT_NO;
          insertRow.PO_NO = item.PO_NO;
          insertRow.GRADE = item.GRADE;
          insertRow.GD_TYPE = "";
          insertRow.DELI_WH_PK = item.WH_PK;
          insertRow.DELI_WH = item.WH_NM;
          insertRow.WHLOC_NM = item.WHLOC_NM;
          insertRow.TLG_IN_WHLOC_PK = item.TLG_IN_WHLOC_PK;
          insertRow.ATT03 = item.ATT_1;
          insertRow.DESCRIPTION = item.DESCRIPTION;
          insertRow.TLG_SA_SALEORDER_D_PK = item.TLG_SA_SALEORDER_D_PK;
          insertRow.TLG_GD_REQ_D_PK = item.PK;
          insertRow.TABLE_PK = item.PK;
          insertRow.TABLE_NM = item.TABLE_NM;
          insertRow.PARENT_PK = "";
          insertRow.ACC_GET_YN = "";
          insertRow.TLG_CO_SALEORDER_D_PK = item.TLG_CO_SALEORDER_D_PK;
          insertRow.TLG_SA_SALEORDER_M_PK = item.TLG_SA_SALEORDER_M_PK;
          insertRow.REQ_SLIP = "";
          insertRow.SOURCE_BPG_YN = item.SOURCE_BPG_YN;
          insertRow._rowstatus = "INSERT";
          insertRow.RowID = this._uniqueID();
          this.dsGrdDetail.unshift(insertRow);
        });
      }
    },
    callBackPartner(objData) {
      if (objData) {
        switch (this.objClick) {
          case "END_USER":
            this.modelMaster.END_USER_NM =
              objData.PARTNER_ID + " * " + objData.PARTNER_NAME;
            this.modelMaster.END_USER_PK = objData.PK;
            break;
          case "DELI_TO":
            this.modelMaster.PARTNER_NM =
              objData.PARTNER_ID + " * " + objData.PARTNER_NAME;
            this.modelMaster.CUST_PK = objData.PK;
            break;
        }
      }
    },
    callBackWarehouse(objData) {
      if (objData) {
        switch (this.objClick) {
          case "GrdDetail_Cell_DELI_WH":
            this.$refs.grdDetail.instance.cellValue(
              this.cellDblClickGrdDetail.rowIndex,
              "DELI_WH_PK",
              objData.PK
            );
            this.$refs.grdDetail.instance.cellValue(
              this.cellDblClickGrdDetail.rowIndex,
              "DELI_WH",
              objData.WH_ID + " - " + objData.WH_NAME
            );
            this.$refs.grdDetail.instance.saveEditData();
            break;
        }
      }
    },
    callBackCurrentStock(objData) {
      if (objData) {
        objData.forEach((item) => {
          let insertRow = {};

          insertRow.PK = "";
          insertRow.TLG_GD_OUTGO_M_PK = this.modelMaster.PK;
          insertRow.SEQ = this.dsGrdDetail.length + 1;
          insertRow.REF_NO = "";
          insertRow.REQ_ITEM_PK = "";
          insertRow.REQ_ITEM_CD = "";
          insertRow.REQ_ITEM_NM = "";
          insertRow.TOTAL_BC = 0;
          insertRow.OUT_ITEM_PK = item.TLG_IT_ITEM_PK;
          insertRow.OUT_ITEM_CD = item.ITEM_CODE;
          insertRow.OUT_ITEM_NM = item.ITEM_NAME;
          insertRow.CUST_ITEM_CODE = "";
          insertRow.CUST_ITEM_NAME = "";
          insertRow.REQ_QTY = 0;
          insertRow.REQ_UOM = "";
          insertRow.OUT_QTY = item.STOCK_QTY;
          insertRow.OUT_UOM = item.UOM;

          insertRow.PALLET_QTY = "";
          insertRow.UNIT_PRICE = "";
          insertRow.ITEM_AMT = "";
          insertRow.DC_RATE_1 = "";
          insertRow.DC_AMT_1 = "";
          insertRow.DC_RATE_2 = "";
          insertRow.DC_AMT_2 = "";
          insertRow.DC_RATE_3 = "";
          insertRow.DC_AMT_3 = "";
          insertRow.DC_RATE_4 = "";
          insertRow.DC_AMT_4 = "";
          insertRow.DC_AMT_TT = "";
          insertRow.VAT_RATE = "";
          insertRow.VAT_AMT = "";
          insertRow.TOTAL_AMT = "";
          insertRow.LOT_NO = item.LOT_NO;
          insertRow.PO_NO = item.PO_NO;
          insertRow.GRADE = item.GRADE;
          insertRow.GD_TYPE = "";
          insertRow.DELI_WH_PK = item.TLG_IN_WAREHOUSE_PK;
          insertRow.DELI_WH = item.WH_NAME;
          insertRow.WHLOC_NM = item.LOC_NAME;
          insertRow.TLG_IN_WHLOC_PK = item.TLG_IN_WHLOC_PK;
          insertRow.ATT03 = "";
          insertRow.DESCRIPTION = "";
          insertRow.TLG_SA_SALEORDER_D_PK = "";
          insertRow.TLG_GD_REQ_D_PK = "";
          insertRow.TABLE_PK = "";
          insertRow.TABLE_NM = "";
          insertRow.PARENT_PK = "";
          insertRow.ACC_GET_YN = "";
          insertRow.TLG_CO_SALEORDER_D_PK = "";
          insertRow.TLG_SA_SALEORDER_M_PK = item.TLG_SA_SALEORDER_M_PK;
          insertRow.REQ_SLIP = "";
          insertRow.SOURCE_BPG_YN = "Y";
          insertRow._rowstatus = "INSERT";
          insertRow.RowID = this._uniqueID();
          this.dsGrdDetail.unshift(insertRow);
        });
      }
    },
    callBackLogisticCode(objData) {},
    callBackLocation(objData) {
      if (objData) {
        switch (this.objClick) {
          case "GrdDetail_Cell_WHLOC":
            this.$refs.grdDetail.instance.cellValue(
              this.cellDblClickGrdDetail.rowIndex,
              "TLG_IN_WHLOC_PK",
              objData.TLG_IN_WHLOC_PK
            );
            this.$refs.grdDetail.instance.cellValue(
              this.cellDblClickGrdDetail.rowIndex,
              "WHLOC_NM",
              objData.LOC_NAME
            );
            this.$refs.grdDetail.instance.saveEditData();
            break;
        }
      }
    },
    onValidate() {
      if (!this._hasValue(this.modelMaster.CUST_PK)) {
        this.$refs.alertDialog.showAlert(
          "error",
          "Error Occurs",
          this.$t("msg_please_input_customer")
        );
        return false;
      }
      return true;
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
      }
      this.InputProcess(e.data);
    },
    InputProcess(item) {
      if (this.isAutoCal) {
        let dQuantiy = Number(item.OUT_QTY);
        let dPrice = Number(item.UNIT_PRICE);
        let dAmount = dQuantiy * dPrice;
        item.ITEM_AMT = dAmount;
        let dVATAmount1 = (Number(item.ITEM_AMT) * Number(item.VAT_RATE)) / 100;
        item.VAT_AMT = dVATAmount1;
        let dTotalAmount1 = Number(item.ITEM_AMT) + Number(item.VAT_AMT);
        item.TOTAL_AMT = dTotalAmount1;
        // this.TotalAmount();
      }
      this.TotalAmount();
    },
    TotalAmount() {
      let sumItemAmount = 0;
      let sumVatAmount = 0;
      let sumAmount = 0;
      let sumOutQty = 0;
      for (let i = 0; i < this.dsGrdDetail.length; i++) {
        sumItemAmount = sumItemAmount + Number(this.dsGrdDetail[i].ITEM_AMT);
        sumVatAmount = sumVatAmount + Number(this.dsGrdDetail[i].VAT_AMT);
        sumAmount = sumAmount + Number(this.dsGrdDetail[i].TOTAL_AMT);
        sumOutQty = sumOutQty + Number(this.dsGrdDetail[i].OUT_QTY);
      }
      this.modelMaster.ITEM_AMOUNT = sumItemAmount;
      this.modelMaster.TAX_AMT = sumVatAmount;
      this.modelMaster.TOTAL_AMT = sumAmount;
      this.modelMaster.TOTAL_OUT_QTY = sumOutQty;
    },
    async DSO_LG_5010020_2(action = "update") {
      this.$refs.grdDetail.instance.saveEditData();
      const dso = {
        type: "grid",
        selpro: "LG_SEL_5010020_2_NOCACHE",
        updpro: "LG_UPD_5010020_2",
        para: [this.modelMaster.PK],
        elname: [
          "_rowstatus",
          "PK",
          "TLG_GD_OUTGO_M_PK",
          "SEQ",
          "REF_NO",
          "REQ_ITEM_PK",
          "TOTAL_BC",
          "OUT_ITEM_PK",
          "OUT_ITEM_CD",
          "REQ_QTY",
          "REQ_UOM",
          "OUT_QTY",
          "OUT_UOM",
          "PALLET_QTY",
          "UNIT_PRICE",
          "ITEM_AMT",
          "DC_RATE_1",
          "DC_AMT_1",
          "DC_RATE_2",
          "DC_AMT_2",
          "DC_RATE_3",
          "DC_AMT_3",
          "DC_RATE_4",
          "DC_AMT_4",
          "DC_AMT_TT",
          "VAT_RATE",
          "VAT_AMT",
          "TOTAL_AMT",
          "LOT_NO",
          "PO_NO",
          "GRADE",
          "GD_TYPE",
          "DELI_WH_PK",
          "TLG_IN_WHLOC_PK",
          "ATT03",
          "DESCRIPTION",
          "TLG_SA_SALEORDER_D_PK",
          "TLG_GD_REQ_D_PK",
          "TABLE_PK",
          "TABLE_NM",
          "PARENT_PK",
          "ACC_GET_YN",
          "TLG_CO_SALEORDER_D_PK",
          "TLG_SA_SALEORDER_M_PK",
          "REQ_SLIP",
          "SOURCE_BPG_YN",
        ],
        data: this.dsGrdDetail,
      };
      let row = await this._dsoCall(dso, action, false);

      if (row) {
        // row.forEach(ee1 => {
          // if(ee1.VAT_RATE==null) ee1.VAT_RATE = 0
          // if(ee1.ITEM_AMT==null) ee1.ITEM_AMT = 0
          // ee1.VAT_AMT = (ee1.VAT_RATE * ee1.ITEM_AMT) / 100
        // });
        this.dsGrdDetail = row;
        //this.$refs.grdDetail.instance.clearSelection();
      }
    },
    async DSO_LG_5010020_1(action = "update") {
      const dso = {
        type: "control",
        selpro: "LG_SEL_5010020_1_NOCACHE",
        updpro: "LG_UPD_5010020_1",
        para: [this.modelMaster.PK],
        elname: [
          "_rowstatus",
          "PK",
          "SLIP_DT",
          "INPUT_DT",
          "INPUT_HOUR",
          "REF_NO",
          "CHARGER_PK",
          "END_USER_PK",
          "CUST_PK",
          "DELI_LOC_PK",
          "ITEM_AMOUNT",
          "TAX_AMT",
          "TOTAL_AMT",
          "CCY",
          "EX_RATE",
          "DESCRIPTION",
          "DESC_AR",
          "LOCAL_DESC_AR",
          "SLIP_TYPE",
          "OUT_WH_PK",
          "BOOKING_NO",
          "CONT_NO",
          "SEAL_NO",
          "CLOSING_TIME",
          "VESSEL_NAME",
          "DEST_PORT",
          "ETD",
          "ETA",
          "VOUCHERNO",
          "TCO_COMPANY_PK",
        ],
        data: this.modelMaster,
      };
      let row = await this._dsoCall(dso, action, false);
      if (row) {
        if (this.modelMaster._rowstatus == "DELETE") {
          this.resetInputData();
        } else {
          this.modelMaster = {
            ...row
          };
          // console.log('1 ', this.modelMaster);
          if (this.modelMaster.PK != "") {
            if (this.modelMaster.STATUS == "APPROVED") {
              this.gw_btnSubmit.visibled = false;
              this.gw_btnSave.visibled = false;
              this.gw_btnDelete.visibled = false;
              this.gw_btnDeleteDetail.visibled = false;
              this.gw_btnSaveDetail.visibled = false;
            } else {
              this.gw_btnSubmit.visibled = true;
              this.gw_btnSave.visibled = true;
              this.gw_btnDelete.visibled = true;
              this.gw_btnDeleteDetail.visibled = true;
              this.gw_btnSaveDetail.visibled = true;
            }
          } else {
            this.gw_btnSubmit.visibled = false;
            this.gw_btnDelete.visibled = false;

            this.gw_btnSave.visibled = true;
            this.gw_btnDeleteDetail.visibled = true;
            this.gw_btnSaveDetail.visibled = true;
          }
          if (action == "update") {
            for (let i = 0; i < this.dsGrdDetail.length; i++) {
              this.dsGrdDetail[i].TLG_GD_OUTGO_M_PK = this.modelMaster.PK;
            }
            this.DSO_LG_5010020_2();
          }
        }
      }
    },
    /*NOTE: */
    async DSO_GRD_5010020(_param) {
      const dso = {
        type: "grid",
        selpro: "LG_SEL_5010020",
        para: _param,
      };
      this.dataGrid1 = await this._dsoCall(dso, "select", false);
    },
    /*NOTE: */
    async LG_LST_5010020(_param) {
      const dso = {
        type: "list",
        selpro: "LG_LST_5010020",
        para: _param,
      };
      switch (_param[0]) {
        case "COMPANY":
          this.dataList.lstCompany = await this._dsoCall(dso, "select", false);
          this.dataList.lstCompany.unshift({
            CODEKEY: "",
            CODEDESC: "All"
          });
          this.model_Left.v_Company = "";
          this.onChangeField("lstCompanySearch");
          break;
        case "WAREHOUSE":
          this.dataList.lstWH = await this._dsoCall(dso, "select", false);
          this.dataList.lstWH.unshift({
            CODEKEY: "",
            CODEDESC: "All"
          });
          this.model_Left.v_WH = "";
          this.modelMaster.RTN_WH_PK = "";
          break;
        case "SLIP_TYPE":
          this.dataList.lstSlipType = await this._dsoCall(dso, "select", false);
          this.dataList.lstSlipType.unshift({
            CODEKEY: "",
            CODEDESC: ""
          });
          this.modelMaster.SLIP_TYPE = "";
          break;
        case "CCY":
          this.dataList.lstCCY = await this._dsoCall(dso, "select", false);
          if (this.dataList.lstCCY.length > 0) {
            this.modelMaster.CCY = this.dataList.lstCCY[0].CODEKEY;
          } else {
            this.dataList.lstCCY.unshift({
              CODEKEY: "",
              CODEDESC: ""
            });
            this.modelMaster.CCY = "";
          }
          break;
        case "DEST_PORT":
          this.dataList.lstDestPort = await this._dsoCall(dso, "select", false);
          this.dataList.lstDestPort.unshift({
            CODEKEY: "",
            CODEDESC: ""
          });
          this.modelMaster.DEST_PORT = "";
          break;
        case "LGIN0310":
          var _dataTemp = await this._dsoCall(dso, "select", false);
          this.DAYS = _dataTemp[0].DAYS;
          this.FROM_HOUR = _dataTemp[0].FROM_HOUR;
          this.TO_HOUR = _dataTemp[0].TO_HOUR;
          break;
      }
    },
    /*NOTE: */
    async DSO_GRD_5010020_POP_REQGD(action = "update") {
      const dso = {
        type: "grid",
        selpro: "LG_SEL_5010020_POP_REQGD",
        para: [
          this.modelReqGDSearch.FROM_DT,
          this.modelReqGDSearch.TO_DT,
          this.modelReqGDSearch.PARTNER_NO,
          this.modelReqGDSearch.ITEM,
          this.user.THR_ABEMP_PK,
          this.modelReqGDSearch.USER_YN ? "Y" : "N",
          this.modelReqGDSearch.COMPANY,
        ],
      };
      this.dsGrdReqGDSearch = await this._dsoCall(dso, "select", false);
    },
    /*NOTE: */
    async DSO_GRD_5010020_POP_REQGD_1(action = "update") {
      const dso = {
        type: "control",
        selpro: "LG_SEL_5010020_POP_REQGD_1",
        para: [this.modelReqGDMaster.PK],
      };
      let row = await this._dsoCall(dso, "select", false);
      if (row) {
        this.modelReqGDMaster = {
          ...row
        };
      }
    },
    /*NOTE: */
    async DSO_GRD_5010020_POP_REQGD_2(action = "update") {
      const dso = {
        type: "grid",
        selpro: "LG_SEL_5010020_POP_REQGD_2",
        para: [this.modelReqGDMaster.PK],
      };
      const result = await this._dsoCall(dso, "select", false);
      if (result) {
        this.dsGrdReqGDDetail = result;
      }
    },
    async LG_PRO_5010020(action = "update") {
      const dso = {
        type: "process",
        updpro: "LG_PRO_5010020",
        para: [this.modelMaster.PK],
      };
      let row = await this._dsoCall(dso, action, false);
      if (row) {
        this.showNotification("success", "Information", this.$t("success"));
      }
    },
  },
};
</script>
