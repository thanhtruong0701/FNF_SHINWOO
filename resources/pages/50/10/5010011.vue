<template>
<v-container fluid class="pa-0" v-resize="onResize">
  <v-row no-gutters>
    <v-col :md="cols_left" class="clsLeft pa-0" v-show="this.isShowLeft">
      <v-card class="pa-2 pt-0">
        <v-row align="center" justify="space-between" class="pt-3">
          <v-col md="4" class="pt-0">
            <BaseDatePicker :label="$t('date_from')" v-model="modelSearch.P_FROM_DT" start />
          </v-col>
          <v-col md="4" class="pt-0">
            <BaseDatePicker :label="$t('date_to')" v-model="modelSearch.P_TO_DT" default />
          </v-col>

          <v-col md="4" class="pt-0">
            <div class="d-flex justify-center">
              <BaseButton icon_type="search" :btn_text="$t('search')" :disabled="isProcessing" @onclick="onClickButton('btnSearch')" />
            </div>
          </v-col>
        </v-row>
        <v-row align="center" justify="space-between" class="pt-0">
          <v-col md="12" class="pt-0">
            <BaseSelect :label="$t('company')" v-model="modelSearch.P_COMPANY_PK" :lstData="dataList.lstCompany" item-text="TEXT" item-value="PK" @change="onChangeField('lstCompanySearch')" />
          </v-col>
        </v-row>
        <v-row dense align="center" justify="space-between" class="pt-0">
          <v-col md="12" class="pt-0">
            <BaseInput :label="$t('item')" v-model="modelSearch.P_ITEM" />
          </v-col>
        </v-row>
        <v-row dense align="center" justify="space-between" class="pt-0">
          <v-col md="8" class="pt-0">
            <BaseInput :label="$t('partner_no')" v-model="modelSearch.P_SEARCH_NO" />
          </v-col>
          <v-col md="4" class="pt-0">
            <BaseCheckbox :label="$t('user_yn')" true-value="Y" false-value="N" v-model="modelSearch.P_USER_YN" />
          </v-col>
        </v-row>

        <v-row>
          <v-col md="12" class="pt-0">
            <DataGridView column-resizing-mode="widget" ref="grdSearch" sel_procedure="LG_SEL_5010011_NOCACHE" upd_procedure="" select_mode="Single" :auto_load="false" :max_height="limitHeightGrd1" @cellClick="onCellClickGrdSearch" :filter_paras="[modelSearch.P_FROM_DT,modelSearch.P_TO_DT, modelSearch.P_SEARCH_NO, modelSearch.P_ITEM, user.THR_ABEMP_PK, modelSearch.P_USER_YN, modelSearch.P_COMPANY_PK]" :update_paras="[]" :header="headerSearch" />
          </v-col>
        </v-row>
      </v-card>
    </v-col>
    <v-col :md="cols_right" class="pa-0">
      <v-card class="pa-2 pt-0">
        <v-row align="center" justify="space-between" class="pt-3">
          <v-col md="2" class="pt-0">
            <BaseInput :label="$t('slip_no')" v-model="modelMaster.SLIP_NO" readonly />
          </v-col>

          <v-col md="2" class="pt-0">
            <BaseDatePicker :label="$t('slip_date')" v-model="modelMaster.REQ_DATE" default />
          </v-col>

          <v-col class="pt-0" md="2" align="center">
            <b style="color:red; ">{{this.modelMaster.STATUS}}</b>
          </v-col>

          <v-col md="6" class="pt-0">
            <v-row justify="end" class="mr-1">
              <BaseButton icon_type="submit" :btn_text="$t('submit')" :disabled="isPopYN || !(modelMaster.STATUS_CODE=='1')" @onclick="onClickButton('btnSubmit')" />
              <BaseButton icon_type="new" :btn_text="$t('new')" :disabled="isPopYN || isProcessing" @onclick="onClickButton('btnAddNewMaster')" />
              <BaseButton icon_type="delete" :btn_text="$t('delete')" :disabled="isPopYN || isProcessing" @onclick="onClickButton('btnDelMaster')" />
              <BaseButton icon_type="save" :btn_text="$t('save')" :disabled="isPopYN || isProcessing" @onclick="onClickButton('btnSaveMaster')" />
              <BaseButton icon_type="print" :btn_text="$t('print')" :disabled="isPopYN || isProcessing" @onclick="onPrintReq" />
            </v-row>
          </v-col>

        </v-row>

        <v-row align="center" justify="space-between" class="pt-0">
          <v-col md="4" class="pt-0">
            <BaseInput :label="$t('ref_no')" v-model="modelMaster.REF_NO" />
          </v-col>
          <v-col md="2" class="pt-0">
            <BaseSelect :label="$t('out_type')" v-model="modelMaster.OUT_TYPE" :lstData="dataList.lstOutType" item-text="NAME" item-value="CODE" />
          </v-col>
          <v-col md="6" class="pt-0">
            <BaseInput :label="$t('charger_name')" v-model="modelMaster.CHARGER_NM" readonly />
          </v-col>
        </v-row>
        <v-row align="center" justify="space-between" class="pt-0">
          <v-col md="4" class="pt-0">
            <BaseInput :label="$t('deli_to_name')" v-model="modelMaster.PARTNER_NAME" readonly>
              <template v-slot:append>
                <BaseButton icon_type="find" onlyIcon @onclick="onClickLabel('DELI_TO')" />
              </template>
            </BaseInput>
          </v-col>
          <v-col md="2" class="pt-0">
            <BaseInput :label="$t('deli_loc')" v-model="modelMaster.LOC_NM" readonly>
              <template v-slot:append>
                <BaseButton icon_type="find" onlyIcon @onclick="onClickLabel('DELI_LOC')" />
              </template>
            </BaseInput>
          </v-col>
          <v-col md="2" class="pt-0">
            <BaseSelect :label="$t('dest_port')" v-model="modelMaster.DEST_PORT" :lstData="dataList.lstDestPort" item-text="NAME" item-value="CODE" :icon="true" @iconclick="onClickLabel('DEST_PORT')" />
          </v-col>
          <v-col md="2" class="pt-0">
            <BaseInput :label="$t('driver_name')" v-model="modelMaster.DRIVER_NAME" />
          </v-col>
          <v-col md="2" class="pt-0">
            <BaseInput :label="$t('contact_no')" v-model="modelMaster.CONTACT_NO" />
          </v-col>
        </v-row>
        <v-row align="center" justify="space-between" class="pt-0">
          <v-col md="2" class="pt-0">
            <BaseSelect :label="$t('ccy')" v-model="modelMaster.TR_CCY" :lstData="dataList.lstCurrency" item-text="NAME" item-value="CODE" />
          </v-col>
          <v-col md="2" class="pt-0">
            <BaseInput :label="$t('ex_rate')" v-model="modelMaster.EX_RATE" number="0" />
          </v-col>
          <v-col md="2" class="pt-0">
            <BaseInput :label="$t('total_amt')" v-model="modelMaster.TOTAL_AMOUNT" number="0" readonly />
          </v-col>
          <v-col md="2" class="pt-0">
            <BaseInput :label="$t('booking_no')" v-model="modelMaster.BOOKING_NO" />
          </v-col>
          <v-col md="2" class="pt-0">
            <BaseInput :label="$t('cont_no')" v-model="modelMaster.CONT_NO" />
          </v-col>
          <v-col md="2" class="pt-0">
            <BaseInput :label="$t('seal_no')" v-model="modelMaster.SEAL_NO" />
          </v-col>

        </v-row>
        <v-row align="center" justify="space-between" class="pt-0">
          <v-col md="4" class="pt-0">
            <BaseInput :label="$t('remark')" v-model="modelMaster.DESCRIPTION" />
          </v-col>
          <v-col md="2" class="pt-0">
            <BaseDatePicker :label="$t('etd')" v-model="modelMaster.ETD" default />
          </v-col>
          <v-col md="2" class="pt-0">
            <BaseDatePicker :label="$t('eta')" v-model="modelMaster.ETA" default />
          </v-col>

          <v-col md="2" class="pt-0">
            <BaseInput :label="$t('closing_time')" v-model="modelMaster.CLOSING_TIME" />
          </v-col>
          <v-col md="2" class="pt-0">
            <BaseInput :label="$t('vessel_name')" v-model="modelMaster.VESSEL_NAME" />
          </v-col>
        </v-row>

        <v-row align="center" justify="space-between" class="pa-0">
          <v-col :cols="cols_left2" class="pt-0">
            <v-row align="center" justify="space-between" class="pt-0">
              <v-col md="1" class="pt-0" align="left">
                <v-row justify="begin" class="mr-1">
                  <BaseButton btn_type="icon" :icon_type="isShowLeft ? 'left' : 'right'" :btn_text="isShowLeft ?  $t('collapse') : $t('expand')" :disabled="isProcessing" @onclick="onShowLeft" />
                </v-row>
              </v-col>
              <v-col md="1" class="pt-0">
                <v-row justify="begin" class="mr-1">
                  <BaseButton btn_type="icon" :icon_type="isShowHideCols ? 'eye_on' : 'eye_off'" :btn_text="isShowHideCols ? $t('hide_cols') : $t('show_cols')" :disabled="isProcessing" @onclick="onShowHideCols" />
                </v-row>
              </v-col>
              <v-col md="2" class="pt-0">
                <BaseInput :label="$t('total_qty')" v-model="modelMaster.TOTAL_REQ_QTY" number="0" readonly />
              </v-col>
              <v-col md="2" class="pt-0">
                <BaseCheckbox :label="$t('auto_cal')" true-value="Y" false-value="N" v-model="modelOthers.CHK_AUTO" />
              </v-col>
              <v-col :md="typeSite != 'ILSHIN' ? 5 : 6" class="pt-0">
                <v-row justify="end" class="mr-1">
                  <BaseButton icon_type="select" :btn_text="$t('fill_to_select')" v-show="isPopYN" @onclick="onClickButton('btnSelectData')" />
                  <BaseButton icon_type="new" :btn_text="typeSite != 'ILSHIN' ? $t('deli_plan') : $t('so_stock')" :disabled="isPopYN || isProcessing" @onclick="onClickButton('btnAddDeliPlan')" />
                  <BaseButton icon_type="new" :btn_text="$t('result')" :disabled="isPopYN || isProcessing" @onclick="onClickButton('btnAddResult')" v-if="typeSite == 'ILSHIN'" />
                  <BaseButton icon_type="new" :btn_text="$t('s_order')" :disabled="isPopYN || isProcessing" @onclick="onClickButton('btnSOrder')" v-if="typeSite == 'ILSHIN'" />
                  <BaseButton icon_type="new" :btn_text="$t('stock')" :disabled="isPopYN || isProcessing" @onclick="onClickButton('btnStock')" v-if="typeSite == 'ILSHIN'" />
                  <BaseButton icon_type="undelete" :btn_text="$t('undelete')" :disabled="isPopYN || isProcessing" @onclick="onClickButton('btnUnDeleteDetail')" />
                  <BaseButton icon_type="delete" :btn_text="$t('delete')" :disabled="isPopYN || isProcessing" @onclick="onClickButton('btnDeleteDetail')" />
                </v-row>
              </v-col>
              <v-col md="1" class="pt-0" v-if="typeSite != 'ILSHIN'">
                <v-row justify="end" class="mr-1">
                  <BaseButton btn_type="icon" :icon_type="isShowRight ? 'right' : 'left'" :btn_text="isShowRight ?  $t('hide_bc') : $t('show_bc')" :disabled="isProcessing" @onclick="onShowRight" />
                </v-row>
              </v-col>
            </v-row>
            <!-- Search Panel -->
            <v-row align="center" justify="center">
              <v-col md="12" class="pt-0">
                <DataGridView column-resizing-mode="widget" ref="grdDetail" sel_procedure="LG_SEL_5010011_2_NOCACHE" upd_procedure="LG_UPD_5010011_2" :select_mode="isPopYN ? 'Multiple' : 'MultipleHideBox'" :auto_load="false" :max_height="limitHeightGrd2" @row-updated="onCheckUpdated" @setdtDetailource="onAfterLoad" @cellClick="onCellClickGrdDetail" @cellDblClick="onCellDbClick" :filter_paras="[modelMaster.PK]" 
                :update_paras="[ 'PK', 'SEQ', 'REF_NO', 'REQ_ITEM_PK', 'REQ_ITEM_CODE', 'ITEM_BC', 'REQ_ITEM_NAME', 'CUST_ITEM_CODE', 'CUST_ITEM_NAME', 'REQ_QTY', 'REQ_UOM', 'ITEM_QTY', 'ITEM_UOM', 'PACKING_QTY', 'UNIT_PRICE', 'ITEM_AMOUNT', 'VAT_RATE', 'VAT_AMOUNT', 'TOTAL_AMOUNT', 'LOT_NO', 'PO_NO', 'GRADE', 'WH_PK', 'WH_NAME', 'LOC_NAME', 'DESCRIPTION', 'TLG_GD_REQ_M_PK', 'TLG_SA_SALEORDER_D_PK', 'TABLE_NAME', 'TABLE_PK', 'TLG_CO_SALEORDER_D_PK', 'TLG_SA_SALEORDER_M_PK', 'TLG_IN_WHLOC_PK', 'ATT_1', 'REF_QTY','REF_UOM','REF_QTY_2','REF_UOM_2', 'EXPIRE_DATE_1', 'FREE_QTY_01', 'FREE_QTY_02', 'FREE_QTY_03', 'FREE_CODE_01', 'FREE_CODE_02', 'FREE_CODE_03', 'FREE_DATE_01', 'FREE_DATE_02', 'FREE_DATE_03', 'LIST_ITEM_BC' ]" 
                :header="headerDetail1" />
              </v-col>
            </v-row>
          </v-col>
          <v-col :cols="cols_right2" class="pt-0" v-show="isShowRight">
            <v-row align="center" justify="space-between">
              <v-col md="12" class="pt-0">
                <v-row justify="end" class="mr-1">
                  <BaseButton icon_type="print" :btn_text="$t('print_pkl')" :disabled="isProcessing" @onclick="onPrintBC" />
                  <BaseButton icon_type="view" :btn_text="$t('view_detail')" v-show="!isPopYN" :disabled="isPopYN ||isProcessing" @onclick="onClickButton('btnViewBarcode')" />
                </v-row>
              </v-col>
            </v-row>

            <v-row align="center" justify="center">
              <v-col md="12" class="pt-0">
                <DataGridView column-resizing-mode="widget" ref="grdDetailBC" sel_procedure="LG_SEL_MAPBARCODE01_2_NOCACHE" upd_procedure="LG_UPD_MAPBARCODE01_2_NOCACHE" select_mode="Single" :auto_load="false" :max_height="limitHeightGrd2" @cellClick="onGrdBCClick"
                :filter_paras="[ modelSearchBC.P_TABLE_MASTER_PK, modelSearchBC.P_TABLE_DETAIL_PK, modelSearchBC.P_TABLE_MASTER_NM, modelSearchBC.P_TABLE_DETAIL_NM, modelSearchBC.P_ITEM_PK, modelSearchBC.P_WH_PK, modelSearchBC.P_LOC_PK ]" 
                :update_paras="[ 'PK','ITEM_BC','QTY','ROLL_NO','LOT_NO','PO_NO','GRADE','WH_NAME','LOC_NAME', 'TABLE_MASTER_NM','TABLE_MASTER_PK','TABLE_DETAIL_NM','TABLE_DETAIL_PK', 'TLG_IT_ITEM_PK','TLG_IN_ITEMBC_DETAIL_PK','TLG_IN_WAREHOUSE_PK','TLG_IN_WHLOC_PK' ]" 
                :header="headerDetail2" />
              </v-col>
            </v-row>
          </v-col>
        </v-row>
      </v-card>
    </v-col>
  </v-row>

  <v-sheet id="printHTML02" ref="printHTML02" class="d-none">
    <div>
      <table border="0" cellspacing="0" cellspadding="0" style="height: 100%; width: 100%; margin-bottom: 16px" v-for="(item, idx) in printHTML02List" :key="idx">
        <tr height="5%">
          <td colspan="10">
            <table border="1" cellspacing="0" cellspadding="0" style="table-layout: fixed; height: 100%; width: 100%">
              <tr>
                <td colspan="9" style="background-color:#fff2cc">
                  <div style="display: flex; align-items: center;justify-content: center;height: 100%;width: 100%;text-align: center;"> {{item.ITEM_NAME}}</div>
                </td>
                <td colspan="3" rowspan="2">
                  <div style="display: flex; align-items: center;justify-content: center;height: 100%;width: 100%;text-align: center;">
                    <BaseQRCode :height="100" :width="100" :value="item.ITEM_BC" />
                  </div>
                </td>
              </tr>
              <tr>
                <td colspan="3">
                  <div style="display: flex; align-items: center;justify-content: center;height: 100%;width: 100%;text-align: center;">{{item.BOXES }} </div>
                </td>
                <td colspan="3">
                  <div style="display: flex; align-items: center;justify-content: center;height: 100%;width: 100%;text-align: center;">{{item.QTY }}</div>
                </td>
                <td colspan="3">
                  <div style="display: flex; align-items: center;justify-content: center;height: 100%;width: 100%;text-align: center;">{{item.SEQ}}</div>
                </td>
              </tr>
            </table>
          </td>
        </tr>
        <tr height="5%">
          <td colspan="10">
            <table border="1" cellspacing="0" cellspadding="0" style="table-layout: fixed; height: 100%; width: 100%">
              <tr style="background-color:#ccffff" height="33%">
                <td colspan="3" rowspan="1">
                  <div style="display: flex; align-items: center;justify-content: center;height: 100%;width: 100%;text-align: center;">Date</div>
                </td>
                <td colspan="3" rowspan="1">
                  <div style="display: flex; align-items: center;justify-content: center;height: 100%;width: 100%;text-align: center;">Pallet No</div>
                </td>
                <td colspan="6" rowspan="1">
                  <div style="display: flex; align-items: center;justify-content: center;height: 100%;width: 100%;text-align: center;">Creater</div>
                </td>
              </tr>
              <tr>
                <td colspan="3">
                  <div style="display: flex; align-items: center;justify-content: center;height: 100%;width: 100%;text-align: center;">{{item.DT}}</div>
                </td>
                <td colspan="3">
                  <div style="display: flex; align-items: center;justify-content: center;height: 100%;width: 100%;text-align: center;">{{item.ITEM_BC}}</div>
                </td>
                <td colspan="6">
                  <div style="display: flex; align-items: center;justify-content: center;height: 100%;width: 100%;text-align: center;">{{item.CRT_BY}}</div>
                </td>
              </tr>
            </table>
          </td>
        </tr>
        <tr height="80%">
          <td colspan="10">
            <table border="1" cellspacing="0" cellspadding="0" style="table-layout: fixed; height: 100%; width: 100%">
              <tr style="background-color:#ccffff">
                <td style="background-color:#ccffff" rowspan="1">
                  <div style="display: flex; align-items: center;justify-content: center;height: 100%;width: 100%;text-align: center;">
                    Seq
                  </div>
                </td>
                <td style="background-color:#ccffff" rowspan="1">
                  <div style="display: flex; align-items: center;justify-content: center;height: 100%;width: 100%;text-align: center;">
                    Box no
                  </div>
                </td>
                <td style="background-color:#ccffff" rowspan="1">
                  <div style="display: flex; align-items: center;justify-content: center;height: 100%;width: 100%;text-align: center;">
                    Box seq
                  </div>
                </td>
                <td style="background-color:#ccffff" rowspan="1">
                  <div style="display: flex; align-items: center;justify-content: center;height: 100%;width: 100%;text-align: center;">
                    Tool
                  </div>
                </td>
                <td style="background-color:#ccffff" rowspan="1">
                  <div style="display: flex; align-items: center;justify-content: center;height: 100%;width: 100%;text-align: center;">
                    Cav
                  </div>
                </td>
                <td style="background-color:#ccffff" rowspan="1">
                  <div style="display: flex; align-items: center;justify-content: center;height: 100%;width: 100%;text-align: center;">
                    Week
                  </div>
                </td>
                <td style="background-color:#ccffff" rowspan="1">
                  <div style="display: flex; align-items: center;justify-content: center;height: 100%;width: 100%;text-align: center;">
                    Mon
                  </div>
                </td>
                <td style="background-color:#ccffff" rowspan="1">
                  <div style="display: flex; align-items: center;justify-content: center;height: 100%;width: 100%;text-align: center;">
                    Qty
                  </div>
                </td>
              </tr>
              <tr v-for="(items, idx) in printPerPageDetail" :key="idx">
                <td>
                  <div style="display: flex; align-items: center;justify-content: center;height: 100%;width: 100%;text-align: center;font-size: 12px;">{{items.SEQ}}
                    &nbsp;</div>
                </td>
                <td>
                  <div style="display: flex; align-items: center;justify-content: center;height: 100%;width: 100%;text-align: center;font-size: 12px;">
                    {{items.ITEM_BC}}
                    &nbsp;</div>
                </td>
                <td>
                  <div style="display: flex; align-items: center;justify-content: center;height: 100%;width: 100%;text-align: center;font-size: 12px;">
                    {{items.BC_SEQ}}
                    &nbsp;</div>
                </td>
                <td>
                  <div style="display: flex; align-items: center;justify-content: center;height: 100%;width: 100%;text-align: center;font-size: 12px;">
                    {{items.TOOL}}
                    &nbsp;</div>
                </td>
                <td>
                  <div style="display: flex; align-items: center;justify-content: center;height: 100%;width: 100%;text-align: center;font-size: 12px;">
                    {{items.CAVITY_CODE}}
                    &nbsp;</div>
                </td>
                <td>
                  <div style="display: flex; align-items: center;justify-content: center;height: 100%;width: 100%;text-align: center;font-size: 12px;">
                    {{items.WORK_WEEK}}
                    &nbsp;</div>
                </td>
                <td>
                  <div style="display: flex; align-items: center;justify-content: center;height: 100%;width: 100%;text-align: center;font-size: 12px;">
                    {{items.WORK_MON}}
                    &nbsp;</div>
                </td>
                <td>
                  <div style="display: flex; align-items: center;justify-content: center;height: 100%;width: 100%;text-align: center;font-size: 12px;">
                    {{items.QTY}}
                    &nbsp;</div>
                </td>
              </tr>

            </table>
          </td>
        </tr>
        <tr height="10%">
          <td colspan="10">
            <table border="1" cellspacing="0" cellspadding="0" style="table-layout: fixed; height: 100%; width: 100%">
              <tr>
                <td colspan="1" style="background-color:#33cccc">
                  <div style="display: flex; align-items: center;justify-content: center;height: 100%;width: 100%;text-align: center;">
                    Remark
                  </div>
                </td>
                <td colspan="14">
                  <div style="display: flex; align-items: center;justify-content: center;height: 100%;width: 100%;text-align: center;"></div>
                </td>
              </tr>
            </table>
          </td>
        </tr>
      </table>
    </div>
  </v-sheet>

  <get-deli-plan ref="refGetDeliPlan" @callBackData="callBackDeliPlan" :typeSite="typeSite" />
  <GetSOStock ref="refGetSOStock" @callBackData="callBackDeliPlan" />
  <confirm-dialog ref="confirmDialog" @onConfirm="onClickButton('btnAgreeCF')"></confirm-dialog>
  <alert-dialog ref="alertDialog"></alert-dialog>
  <partnerdialog ref="delitoDialog" @callBackData="mappingPartner" />
  <partnerlocdialog ref="delitoLocDialog" @callBackData="mappingDeliToLoc" @returnPartnerLocInfo="mappingDeliToLoc" :partnerName="partnerName" />
  <logistic-code-dialog ref="refLogisticCode" @callBackData="callBackLogisticCode" />

  <lgmapbarcodedialog01 ref="refLGMapBarcodeDialog01" @callBackData="callBackMapBarcode" />

  <GetItemFromResult ref="refGetItemFromResult" @callBackData="receiveData01" :objSend="objSend" />
  <GetItemFromSaleOrder ref="refGetItemFromSaleOrder" @callBackData="receiveData02" :objSend="objSend" />
  <Stock ref="refStock" @callBackData="receiveData03" />

  <v-dialog eager v-model="showTypeRPT" max-width="400">
    <v-card outlined tile v-resize="onResize">
      <v-card-title class="headline grey lighten-2">{{ $t("good_delivery_report") }}
      </v-card-title>
      <v-card-text>
        <v-row dense>
          <v-col cols="10">
            <BaseSelect item-value="CODE" item-text="NAME" :label="$t('type_report')" :lstData="lstRPT01" v-model="itemRPT01" disableSearch />
          </v-col>
          <v-col cols="2">
            <BaseButton btn_type="icon" icon_type="excel" :btn_text="$t('report')" @onclick="reportILSHIN01()" />
          </v-col>
        </v-row>
      </v-card-text>
    </v-card>
  </v-dialog>

</v-container>
</template>

<script>
import moment from "moment";
import ConfirmDialog from '@/components/dialog/ConfirmDialog';
import AlertDialog from '@/components/dialog/AlertDialog';
import GetDeliPlan from '@/pages/50/10/5010011_POP01_V2';
import GetSOStock from '@/pages/50/10/5010011_pop01_ilshin';
import LogisticCodeDialog from '@/components/dialog/CommonCodeDialog';
import lgmapbarcodedialog01 from "@/components/dialog/LGMapBarcodeDialog01";
import GetItemFromResult from '@/components/dialog/GetItemFromResult';
import GetItemFromSaleOrder from '@/components/dialog/GetItemFromSaleOrder';
import Stock from '@/components/dialog/ItemStockILSHIN';

export default {

  layout: "default",
  middleware: "user",
  props: ["paras"],

  components: {
    ConfirmDialog,
    AlertDialog,
    GetDeliPlan,
    GetSOStock,
    LogisticCodeDialog,
    GetItemFromResult,
    GetItemFromSaleOrder,
    Stock,
    employeedialog: () => import("@/components/dialog/EmployeeDialog"),
    partnerdialog: () => import("@/components/dialog/PartnerDialogAll"),
    partnerlocdialog: () => import("@/components/dialog/PartnerLocDialog"),
    lgmapbarcodedialog01
  },

  data: () => ({
    headerSearch: [],
    headerDetail1: [],
    headerDetail2: [],
    objSend: {},
    lstRPT01: [{ CODE: "01", NAME: "Good Delivery Report", }, { CODE: "02", NAME: "Good Delivery Request Report", }, ],
    itemRPT01: "01",
    showTypeRPT: false,
    partnerName: "",
    typeSite: "",
    isPopYN: false,
    cols_right: 9,
    cols_left: 3,
    isShowLeft: true,
    isShowHideCols: false,

    isShowRight: false,
    cols_right2: 0,
    cols_left2: 12,

    dataList: {
      lstCompany: [],
      lstDestPort: [],
      lstCurrency: [],
      lstOutType: []
    },
    modelSearch: {
      P_FROM_DT: '',
      P_TO_DT: '',
      P_SEARCH_NO: '',
      P_ITEM: '',
      P_EMP_PK: '',
      P_USER_YN: 'Y',
      P_COMPANY_PK: '',
    },

    modelSearchBC: {
      P_TABLE_MASTER_PK: "",
      P_TABLE_DETAIL_PK: "",
      P_TABLE_MASTER_NM: "",
      P_TABLE_DETAIL_NM: "",
      P_ITEM_PK: "",
      P_WH_PK: "",
      P_LOT_NO: "",
      P_PO_NO: "",
      P_TYPE: "",
      P_ITEM_BC: "",
      P_ROLL_NO: "",
      P_LOC_PK: "",
      ITEMS1: 0,
      ITEMS2: 0,
    },

    modelMaster: {
      _rowstatus: "",
      PK: "",
      SLIP_NO: "",
      REQ_DATE: "",
      STATUS: "",
      REF_NO: "",
      CHARGER_PK: "",
      CHARGER_NM: "",
      CUST_PK: "",
      PARTNER_NAME: "",
      DELI_LOC_PK: "",
      LOC_NM: "",
      TOTAL_AMOUNT: "",
      TR_CCY: "",
      EX_RATE: "",
      DESCRIPTION: "",
      OUT_TYPE: "",
      BOOKING_NO: "",
      CONT_NO: "",
      SEAL_NO: "",
      CLOSING_TIME: "",
      VESSEL_NAME: "",
      DEST_PORT: "",
      ETD: "",
      ETA: "",
      TCO_COMPANY_PK: "",
      TOTAL_REQ_QTY: "",
      STATUS_CODE: "",
      DRIVER_NAME: "",
      CONTACT_NO: ""
    },

    modelOthers: {
      QTY: 0,
      CHK_AUTO: 'Y'
    },

    objClick: "",
    selectedDetail_PK: "",
    deleteProps1: [],
    isProcessing: false,
    selectionMode: 'multiple',

    gw_btnFreeItem: {
      disabled: false,
      visibled: true
    },
    gw_btnSO: {
      disabled: false,
      visibled: true
    },

    actionDialog: false,
    actionProcess: '',

    formIsValid: undefined,

    resultList: [],

    printHTML02List: [],
    printHTML02ListDetail: [],
    drPalletDetail: null,

    printHTML01List: [],
    printHTML01ListDetail: [],

  }),
  created() {
    this.onBodyInit();
    this.initHeader()
  },

  async mounted() {
    if (this._hasValue(this.paras)) {
      this.isPopYN = this.paras[0];
      this.$refs.grdDetail.reRender();
    }
    const dso = {
      type: "list",
      selpro: "LG_RPT_BASIC_INFO_3",
      para: [this.user.USER_ID, this.user.TCO_COMPANY_PK],
    };
    const result = await this._dsoCall(dso, "select", false);
    if (result.length > 0) {
			if (result[0].PARTNER_NAME.indexOf('LOTTE GLOBAL LOGISTICS') == 13) {
				this.typeSite = "LGL"
			};
      if (result[0].PARTNER_NAME.indexOf('KPX') == 0) {
        this.typeSite = "KPX"
      };
      if (result[0].PARTNER_NAME.indexOf('OT MOTOR') == 0) {
        this.typeSite = "OT MOTOR"
      };
      if (result[0].PARTNER_NAME.indexOf('ILSHIN') > -1) {
        this.typeSite = "ILSHIN"
        const dso = {
          type: "list",
          selpro: "LG_GET_COMMONCODE",
          para: ['LGIN0301']
        };
        const result = await this._dsoCall(dso, "select", false);
        this.dataList.lstOutType = result
      };
      if (result[0].PARTNER_NAME.indexOf('WEBCASH GENUWIN') > -1) {
        this.typeSite = "WEBCASH"
      };
			if (result[0].PARTNER_NAME.indexOf('SHINWOO') == 0) {
				this.typeSite = "SHINWOO"
			};
      if (result[0].PARTNER_NAME.indexOf('SAMBU') == 13) {
        this.typeSite = "SAMBU"
      };
    }
  },
  watch: {
    isShowRight(val) {
      if (val) {
        this.cols_right2 = 4;
        this.cols_left2 = 8;
      } else {
        this.cols_right2 = 0;
        this.cols_left2 = 12;
      }
    },

    isShowLeft(val) {
      if (val) {
        this.cols_right = 9;
        this.cols_left = 3;
      } else {
        this.cols_right = 12;
        this.cols_left = 0;
      }
    }
  },

  computed: {
    limitHeightGrd1() {
      switch (this.$vuetify.breakpoint.name) {
        case "md":
          return this.windowHeight * 0.56;
          break;
        case "lg":
          return this.windowHeight * 0.62;
          break;
        case "xl":
          return this.windowHeight * 0.68;
          break;
        default:
          return this.windowHeight * 0.56;
      }
    },
    limitHeightGrd2() {
      switch (this.$vuetify.breakpoint.name) {
        case "md":
          return this.windowHeight * 0.43;
          break;
        case "lg":
          return this.windowHeight * 0.49;
          break;
        case "xl":
          return this.windowHeight * 0.57;
          break;
        default:
          return this.windowHeight * 0.43;
      }
    },
    user() {
      return this.$store.getters["auth/user"];
    },
    cwCommonParam() {
      return {
        ...this.$store.getters["auth/cwCommonParam"]
      }
    },
    printPerPageDetail() {
      // console.log("printHTML02ListDetail",this.printHTML02ListDetail)
      for (let i = this.printHTML02ListDetail.length; i < 36; i++) {
        this.printHTML02ListDetail.push({})
      }
      return this.printHTML02ListDetail;
    },
    printHTML02Content() {
      return this.$refs.printHTML02.$el.innerHTML;
    },
  },

  methods: {
    initHeader(){
      this.headerSearch = [  
        {dataField: 'PK',caption: this.$t('pk'), allowEditing: false, visible: false }, 
        {dataField: 'STATUS',caption: this.$t('status'), allowEditing: false }, 
        {dataField: 'SLIP_NO',caption: this.$t('slip_ref_no'), allowEditing: false },
        {dataField: 'REQ_DATE',caption: this.$t('date'), allowEditing: false, dataType: 'date' },  
        {dataField: 'PARTNER_NAME',caption: this.$t('partner'), allowEditing: false }
      ]
      this.headerDetail1 = [  
        {dataField: 'PK',caption: this.$t('pk'), allowEditing: false, visible: false }, 
        {dataField: 'SEQ',caption: this.$t('seq'), allowEditing: false }, 
        {dataField: 'REF_NO',caption: this.$t('ref_no'), allowEditing: true },
        {dataField: 'REQ_ITEM_CODE',caption: this.$t('out_item_code'), allowEditing: false },  
        {dataField: 'ITEM_BC',caption: this.$t('item_bc'), allowEditing: false, formatFloat: 0, visible: false },
        {dataField: 'REQ_ITEM_NAME',caption: this.$t('out_item_name'), allowEditing: false }, 
        {dataField: 'CUST_ITEM_CODE',caption: this.$t('cust_item_code'), allowEditing: false, visible: false },  
        {dataField: 'CUST_ITEM_NAME',caption: this.$t('cust_item_name'), allowEditing: false, visible: false }, 
        {dataField: 'REQ_QTY',caption: this.$t('req_qty'), allowEditing: true, formatFloat: 0 },  
        {dataField: 'REQ_UOM',caption: this.$t('req_uom'), allowEditing: false }, 
        {dataField: 'ITEM_QTY',caption: this.$t('item_qty'), allowEditing: false, formatFloat: 0 },  
        {dataField: 'ITEM_UOM',caption: this.$t('item_uom'), allowEditing: false}, 
        {dataField: 'REF_QTY',caption: this.$t('ref_qty'), allowEditing: true,  formatFloat: 0, visible: this.cwCommonParam.SHOW_REF_QTY == 'Y' },  
        {dataField: 'REF_UOM',caption: this.$t('ref_uom'), allowEditing: false,  visible: this.cwCommonParam.SHOW_REF_QTY == 'Y'  }, 
        {dataField: 'REF_QTY_2',caption: this.$t('ref_qty_2'), allowEditing: true,  formatFloat: 0, visible: this.cwCommonParam.SHOW_REF_QTY_2 == 'Y'  },  
        {dataField: 'REF_UOM_2',caption: this.$t('ref_uom_2'), allowEditing: false, visible: this.cwCommonParam.SHOW_REF_QTY_2 == 'Y' }, 
        {dataField: 'PACKING_QTY',caption: this.$t('packing_qty'), allowEditing: true, formatFloat: 0 }, 
        {dataField: 'UNIT_PRICE',caption: this.$t('u_price'), allowEditing: true, formatFloat: 4,visible: this.isShowHideCols },  
        {dataField: 'ITEM_AMOUNT',caption: this.$t('item_amt'), allowEditing: true, formatFloat: 2,visible: this.isShowHideCols }, 
        {dataField: 'VAT_RATE',caption: this.$t('tax_rate'), allowEditing: true, formatFloat: 0,visible: this.isShowHideCols }, 
        {dataField: 'VAT_AMOUNT',caption: this.$t('tax_amt'), allowEditing: true, formatFloat: 2,visible: this.isShowHideCols }, 
        {dataField: 'TOTAL_AMOUNT',caption: this.$t('total_amt'), allowEditing: false, formatFloat: 2,visible: this.isShowHideCols }, 
        {dataField: 'LOT_NO',caption: this.$t('lot_no'), allowEditing: true },
        {dataField: 'PO_NO',caption: this.$t('po_no'), allowEditing: false },
        {dataField: 'GRADE',caption: this.$t('grade'), allowEditing: false },
        {dataField: 'WH_PK',caption: '_wh_pk', allowEditing: false, visible: false },  
        {dataField: 'WH_NAME',caption: this.$t('wh_name'), allowEditing: false },  
        {dataField: 'LOC_NAME',caption: this.$t('location'), allowEditing: false},
        {dataField: 'DESCRIPTION',caption: this.$t('remark'), allowEditing: true },
        {dataField: 'TLG_GD_REQ_M_PK',caption: '_master_pk', allowEditing: false, visible: false },  
        {dataField: 'TLG_SA_SALEORDER_D_PK',caption: '_so_d_pk', allowEditing: false, visible: false },  
        {dataField: 'TABLE_NAME',caption: '_table_name', allowEditing: false, visible: false },  
        {dataField: 'TABLE_PK',caption: '_table_pk', allowEditing: false, visible: false },  
        {dataField: 'TLG_CO_SALEORDER_D_PK',caption: '_tlg_co_saleorder_d_pk', allowEditing: false, visible: false },  
        {dataField: 'TLG_SA_SALEORDER_M_PK',caption: '_tlg_sa_saleorder_m_pk', allowEditing: false, visible: false },  
        {dataField: 'TLG_IN_WHLOC_PK',caption: '_loc_pk', allowEditing: false, visible: false },  
        {dataField: 'ATT_1',caption: this.$t('dia_cm'), allowEditing: false }, 
        {dataField: 'EXPIRE_DATE_1',caption: this.$t('expire_date_1'), allowEditing: true, dataType: 'date',  visible: this.cwCommonParam.SHOW_EXPIRE_DATE == 'Y' },  
        {dataField: 'FREE_QTY_01',caption:   this.cwCommonParam.COL1_CAP, allowEditing: true, dataType: this.cwCommonParam.COL1_TYPE, formatFloat: this.cwCommonParam.COL1_NUMBER, visible: this.cwCommonParam.COL1_SHOW == 'Y' },
        {dataField: 'FREE_QTY_02',caption:   this.cwCommonParam.COL2_CAP, allowEditing: true, dataType: this.cwCommonParam.COL2_TYPE, formatFloat: this.cwCommonParam.COL2_NUMBER, visible: this.cwCommonParam.COL2_SHOW == 'Y' },
        {dataField: 'FREE_QTY_03',caption:   this.cwCommonParam.COL3_CAP, allowEditing: true, dataType: this.cwCommonParam.COL3_TYPE, formatFloat: this.cwCommonParam.COL3_NUMBER, visible: this.cwCommonParam.COL3_SHOW == 'Y' },
        {dataField: 'FREE_CODE_01',caption:  this.cwCommonParam.COL4_CAP, allowEditing: true, dataType: this.cwCommonParam.COL4_TYPE,  visible: this.cwCommonParam.COL4_SHOW == 'Y' },
        {dataField: 'FREE_CODE_02',caption:  this.cwCommonParam.COL5_CAP, allowEditing: true, dataType: this.cwCommonParam.COL5_TYPE,  visible: this.cwCommonParam.COL5_SHOW == 'Y' },
        {dataField: 'FREE_CODE_03',caption:  this.cwCommonParam.COL6_CAP, allowEditing: true, dataType: this.cwCommonParam.COL6_TYPE,  visible: this.cwCommonParam.COL6_SHOW == 'Y' },
        {dataField: 'FREE_DATE_01',caption:  this.cwCommonParam.COL7_CAP, allowEditing: true, dataType: this.cwCommonParam.COL7_TYPE,  visible: this.cwCommonParam.COL7_SHOW == 'Y' },
        {dataField: 'FREE_DATE_02',caption:  this.cwCommonParam.COL8_CAP, allowEditing: true, dataType: this.cwCommonParam.COL8_TYPE,  visible: this.cwCommonParam.COL8_SHOW == 'Y' },
        {dataField: 'FREE_DATE_03',caption:  this.cwCommonParam.COL9_CAP, allowEditing: true, dataType: this.cwCommonParam.COL9_TYPE,  visible: this.cwCommonParam.COL9_SHOW == 'Y' },

        {dataField: 'LIST_ITEM_BC',caption: this.$t('list_pallet'), allowEditing: false, visible: true },
      ]
      this.headerDetail2 = [
        {dataField:'PK',caption:'PK',allowEditing:false, visible: false },
        {dataField:'ITEM_BC',caption:this.$t('item_barcode'),allowEditing:false},
        {dataField:'QTY',caption:this.$t('qty'),allowEditing:false, formatFloat: 2},
        {dataField:'ROLL_NO',caption:this.$t('roll_no'),allowEditing:false, visible: false},
        {dataField:'LOT_NO',caption:this.$t('lot_no'),allowEditing:false},
        {dataField:'PO_NO',caption:this.$t('po_no'),allowEditing:false},
        {dataField:'GRADE',caption:this.$t('grade'),allowEditing:false, visible: false},
        {dataField:'WH_NAME',caption:this.$t('wh_name'),allowEditing:false, width: 200 },
        {dataField:'LOC_NAME',caption:this.$t('loc_name'),allowEditing:false, width: 200 },
        {dataField:'TABLE_MASTER_NM',caption:'table_master_nm',allowEditing:false, visible: false },
        {dataField:'TABLE_MASTER_PK',caption:'table_master_pk',allowEditing:false, visible: false },
        {dataField:'TABLE_DETAIL_NM',caption:'table_detail_nm',allowEditing:false, visible: false },
        {dataField:'TABLE_DETAIL_PK',caption:'table_detail_pk',allowEditing:false, visible: false },
        {dataField:'TLG_IT_ITEM_PK',caption:'tlg_it_item_pk',allowEditing:false, visible: false },
        {dataField:'TLG_IN_ITEMBC_DETAIL_PK',caption:'TLG_IN_ITEMBC_DETAIL_PK',allowEditing:false, visible: false },
        {dataField:'TLG_IN_WAREHOUSE_PK',caption:'TLG_IN_WAREHOUSE_PK',allowEditing:false, visible: false },
        {dataField:'TLG_IN_WHLOC_PK',caption:'TLG_IN_WHLOC_PK',allowEditing:false, visible: false },
        {dataField:'PA_NET_WEIGHT',caption:this.$t('pa_net_weight'),allowEditing:false,formatFloat:0, visible: false },
        {dataField:'GROSS_WEIGTH',caption:this.$t('gross_weigth'),allowEditing:false,formatFloat:0, visible: false },
        {dataField:'PA_GROSS_WEIGHT',caption:this.$t('pa_gross_weight'),allowEditing:false,formatFloat:0, visible: false },
        {dataField:'WEIGHT',caption:this.$t('weight'),allowEditing:false,formatFloat:0, visible: false },
        {dataField:'LENGHT',caption:this.$t('lenght'),allowEditing:false,formatFloat:0, visible: false }, 
        {dataField:'PROD_DATE',caption:this.$t('prod_date'),allowEditing:false,dataType:'date'},
        {dataField:'CREEL_NO',caption:this.$t('creel_no'),allowEditing:false, visible: false },   
      ]
    },
    //==================================================================================
    async onBodyInit() {
      this.dataList.lstCompany = await this._getCompanyByUser2(this.user.PK);
      this.dataList.lstOutType = await this._getCommonCodePar('LGIN0204', 'O100');

      this.dataList.lstReport = await this._getCommonCodePar('LGCM0050', 'dscd00020');
      let lstCommoncode = await this._getCommonCode2(['LGCM0100', 'IEBS0021'], this.user.TCO_COMPANY_PK);
      this.dataList.lstCurrency = lstCommoncode[0];
      this.dataList.lstDestPort = lstCommoncode[1];
      this.onAddNew_Master();
      // this.dataList.lstDestPortType.unshift({CODE: "", NAME: this.$t('all')});
    },
    async reportILSHIN01() {
      let report = ""
      switch (this.itemRPT01) {
        case "01":
          report = "g_d_req_t1_" + moment(new Date()).format("DD-MM-YYYY_HH-mm-ss");
          try {
            this._ExcelSaveAs(
              await this.$axios.$get("/dso/makereport", {
                responseType: "blob",
                params: {
                  template: "report/50/10/rpt_5010011_t1_ilshin.xlsx",
                  excel: JSON.stringify([{
                    sheet: 1,
                    insertRange: [
											{ range: "C2:L4", proc: "LG_RPT_BASIC_INFO_3", params: [this.user.USER_ID, this.user.TCO_COMPANY_PK], }, 
											{ range: "C6:L15", proc: "LG_RPT_5010011_T1_1_NC", params: [this.modelMaster.PK], }, 
											{ range: "J20:K20", proc: "LG_RPT_5010011_T1_3_NC", params: [this.modelMaster.PK], }, ],
                    insertRows: [{ startRow: 19, proc: "LG_RPT_5010011_T1_4_NC", params: [this.modelMaster.PK], }, ],
                  }, ]),
                  convert: "xlsx",
                },
              }),
              report + ".xlsx"
            );
          } catch (e) {
            this.showNotification( "danger", this.$t("fail_to_export_report"), "", 4000 );
          }
          this.showTypeRPT = false
          break;
        case "02":
          report = "g_d_req_t2_" + moment(new Date()).format("DD-MM-YYYY_HH-mm-ss");
          try {
            this._ExcelSaveAs(
              await this.$axios.$get("/dso/makereport", {
                responseType: "blob",
                params: {
                  template: "report/50/10/rpt_5010011_t2_ilshin.xlsx",
                  excel: JSON.stringify([{
                    sheet: 1,
                    insertRange: [
											{ range: "C1:I3", proc: "LG_RPT_BASIC_INFO_3", params: [this.user.USER_ID, this.user.TCO_COMPANY_PK], }, 
											{ range: "A4:I24", proc: "LG_RPT_5010011_T2_1_NC", params: [this.modelMaster.PK], }, 
											{ range: "C24:C24", proc: "LG_RPT_5010011_T2_3_NC", params: ['65', 'FAC1'], }, 
											{ range: "F14:F14", proc: "LG_RPT_5010011_T2_4_NC", params: [this.modelMaster.PK], }, ],
                    insertRows: [{ startRow: 13, proc: "LG_RPT_5010011_T2_2_NC", params: [this.modelMaster.PK], }, ],
                  }, ]),
                  convert: "xlsx",
                },
              }),
              report + ".xlsx"
            );
          } catch (e) {
            this.showNotification( "danger", this.$t("fail_to_export_report"), "", 4000 );
          }
          this.showTypeRPT = false
          break;

        default:
          break;
      }
    },
    showDialogILSHIN() {
      this.showTypeRPT = true;
    },
    async onPrintReq() {
      switch (this.typeSite) {
        case "ILSHIN":
          this.showDialogILSHIN()
          break;

        default:
          let exceljs = require("@/plugins/exceljs.js");
          if (!!exceljs) {
            exceljs = exceljs.default;
          }
          let report_path = "report/50/10/rpt_5010011_01.xlsx";
          let dso1 = {
            type: 'grid',
            selpro: 'LG_RPT_COMPANY_INFO_02',
            para: [this.modelMaster.TCO_COMPANY_PK]
          };
          let dtCompany = await this._dsoCall(dso1, 'select', false);
          let dso2 = {
            type: 'grid',
            selpro: 'LG_RPT_5010011_01_1_NOCACHE',
            para: [this.modelMaster.PK]
          };
          let dtMaster = await this._dsoCall(dso2, 'select', false);
          let dso3 = {
            type: 'grid',
            selpro: 'LG_RPT_5010011_01_2_NOCACHE',
            para: [this.modelMaster.PK]
          };
          let dtDetail = await this._dsoCall(dso3, 'select', false);
          let startRow = 22;
          let totalRow = startRow + dtDetail.length;
          let totalData = {
            TOTAL_TEXT: "GRAND TOTAL"
          };
          await exceljs.createWorkbook(this, report_path);
          let worksheet = exceljs.worksheet();
          exceljs.setWorksheet("Lien giao KH");
          let barcode = this._generateQRCode(dtMaster[0]["SLIP_NO"]);
          exceljs.insertImageBase64(this, barcode, exceljs.getCellByAddress(this, `J5`));
          exceljs.getCellByAddress(this, `F4`).value = dtCompany[0]["PRINT_DATE"];
          exceljs.getCellByAddress(this, `A6`).value = dtMaster[0]["SLIP_NO_DATE"];
          exceljs.getCellByAddress(this, `I6`).value = dtMaster[0]["CONT_NO"];
          exceljs.getCellByAddress(this, `C10`).value = dtMaster[0]["PARTNER_NAME"];
          exceljs.getCellByAddress(this, `C11`).value = dtMaster[0]["ADDR1"];
          exceljs.getCellByAddress(this, `C12`).value = dtMaster[0]["TAX_CODE"];
          exceljs.getCellByAddress(this, `C13`).value = dtMaster[0]["PHONE_NO"];
          exceljs.getCellByAddress(this, `I13`).value = dtMaster[0]["FAX_NO"];
          exceljs.getCellByAddress(this, `C14`).value = dtMaster[0]["LOC_NM"];
          exceljs.getCellByAddress(this, `C15`).value = dtMaster[0]["DESCRIPTION"];
          exceljs.getCellByAddress(this, `D37`).value = dtMaster[0]["TOTAL_REQ_QTY"];
          exceljs.getCellByAddress(this, `I37`).value = dtMaster[0]["TOTAL_REQ_QTY_BC"];
          exceljs.getCellByAddress(this, `C16`).value = dtMaster[0]["CONT_NO"];
          exceljs.getCellByAddress(this, `C17`).value = dtMaster[0]["DRIVER_NAME"];
          exceljs.getCellByAddress(this, `C18`).value = dtMaster[0]["CONTACT_NO"];
          if (dtDetail.length > 15) {
            //exceljs.insertRows(this,startRow, dtDetail);
            for (let i = 1; i <= dtDetail.length - 15; i++) {
              exceljs.copyRow(startRow + i + 1, startRow + 1, 'c');
            }
          }
          for (let i = 0; i < dtDetail.length; i++) {
            exceljs.getCellByAddress(this, `A${i + startRow}`).value = dtDetail[i]["SEQ"];
            exceljs.getCellByAddress(this, `B${i + startRow}`).value = dtDetail[i]["PO_NO"];
            exceljs.getCellByAddress(this, `C${i + startRow}`).value = dtDetail[i]["REQ_ITEM_NAME"];
            exceljs.getCellByAddress(this, `D${i + startRow}`).value = dtDetail[i]["REQ_QTY"];
            exceljs.getCellByAddress(this, `E${i + startRow}`).value = dtDetail[i]["REQ_UOM"];
            exceljs.getCellByAddress(this, `F${i + startRow}`).value = dtDetail[i]["LOT_NO"];
            exceljs.getCellByAddress(this, `G${i + startRow}`).value = dtDetail[i]["LOC_NAME"];
            exceljs.getCellByAddress(this, `H${i + startRow}`).value = dtDetail[i]["ITEM_BC"];
            exceljs.getCellByAddress(this, `I${i + startRow}`).value = dtDetail[i]["BC_QTY"];
            exceljs.getCellByAddress(this, `J${i + startRow}`).value = dtDetail[i]["DESCRIPTION"];
          }
          exceljs.dowloadWorkbook(this, "rpt_5010011_01_" + this.user.USER_ID + ".xlsx");
          break;
      }
    },
    // async onPrintReq2() {
    //       if(!this._hasValue(this.modelMaster.PK))
    //       {
    //         return;
    //       }
    //       var param = [
    //         {
    //           P_RPT_ID: "rpt5010011_01",
    //           P_RPT_URL: "report/50/10",
    //           P_RPT_FILE: "rpt_5010011_01",
    //           P_M_PK: this.modelMaster.PK,
    //           P_COMPANY: this.modelMaster.TCO_COMPANY_PK,
    //           P_FILE_TYPE: ".xlsx",
    //           P_SECOND_DB_YN :this.SECOND_DB_YN,

    //         },
    //       ];

    //       var file_nm =  "rpt_5010011_01" + this.user.USER_ID  + ".xlsx";

    //       var url_path =  "/report/" + "rptCS50030_1"+ "/" + "rpt_5010011_01";

    //       try {
    //         const result = await this.$axios.$get(url_path, {
    //           responseType: "blob",
    //           params: { para: param },
    //         });
    //         this._ExcelSaveAs(result, file_nm);
    //       } catch (e) {
    //         this.showNotification("danger", e.message, "", 4000);
    //       }
    //     },

    async onPrintBC() {
      if (!this.drPalletDetail.PK) {
        this.showNotification("warning", this.$t("could_not_find_pallet_to_print"));
        return;
      }

      const dso = {
        type: "list",
        selpro: "LG_RPT_5010011_02_P_NOCACHE",
        para: [this.drPalletDetail.PK]
      };
      const res = await this._dsoCall(dso, "select", false);
      this.printHTML02List = res ? [...res] : [];

      const dso2 = {
        type: "list",
        selpro: "LG_RPT_5010011_02_B_NOCACHE", //
        para: [this.drPalletDetail.PK]
      };
      // console.log("printHTML02ListDetail",this.printHTML02ListDetail)
      //this.printHTML02ListDetail=[]
      const res2 = await this._dsoCall(dso2, "select", false);
      this.printHTML02ListDetail = res2 ? [...res2] : [];

      var cont = null;

      this.$nextTick(() => {
        // console.log("vô đây",this.$refs.printHTML02.$el.innerHTML)
        cont = window.open('', '', 'height=500, width=500');
        cont.document.write('<html>');
        cont.document.write('<body>');
        cont.document.write(this.$refs.printHTML02.$el.innerHTML);
        cont.document.write('</body></html>');
        cont.document.close();

      })
      await new Promise((resolve) => {
        setTimeout(resolve, 1000)
      });
      if (cont) {
        cont.print();
        cont.window.close();
      }
    },

    async onGrdBCClick(_event) {
      console.log(_event.data);
      this.drPalletDetail = _event.data;
    },

    onChangeField(obj) {
      switch (obj) {
        case 'lstCompanySearch':
          this.onAddNew_Master();
          break;
      }
    },

    onAfterLoad() {
      this.modelSearchBC.P_TABLE_DETAIL_PK = null;
    },
    //==================================================================================
    onShowHideCols() {
      this.isShowHideCols = !this.isShowHideCols;
      this.$refs.grdDetail.reRender();

    },
    //==================================================================================
    onShowRight() {
      this.isShowRight = !this.isShowRight;
    },
    //==================================================================================
    onShowLeft() {
      this.isShowLeft = !this.isShowLeft;
    },
    //==================================================================================
    onCellDbClick(_event) {
      switch (_event.column.dataField) {
        case 'ITEM_BC':
          if (!this._hasValue(_event.data.PK)) {
            this.$refs.alertDialog.showAlert("warning", "Error", "please_save_detail_first");
            return;
          }

          this.$refs.refLGMapBarcodeDialog01.modelSearch.P_TABLE_MASTER_PK = this.modelMaster.PK;
          this.$refs.refLGMapBarcodeDialog01.modelSearch.P_TABLE_DETAIL_PK = _event.data.PK;
          this.$refs.refLGMapBarcodeDialog01.modelSearch.P_TABLE_MASTER_NM = "TLG_GD_REQ_M";
          this.$refs.refLGMapBarcodeDialog01.modelSearch.P_TABLE_DETAIL_NM = "TLG_GD_REQ_D";
          this.$refs.refLGMapBarcodeDialog01.modelSearch.P_ITEM_PK = _event.data.REQ_ITEM_PK;
          this.$refs.refLGMapBarcodeDialog01.modelSearch.P_WH_PK = _event.data.WH_PK;
          this.$refs.refLGMapBarcodeDialog01.modelSearch.P_LOC_PK = _event.data.TLG_IN_WHLOC_PK;
          this.$refs.refLGMapBarcodeDialog01.modelSearch.P_LOT_NO = _event.data.LOT_NO;
          this.$refs.refLGMapBarcodeDialog01.modelSearch.P_PO_NO = _event.data.PO_NO;
          this.$refs.refLGMapBarcodeDialog01.modelSearch.P_TYPE = "OUT";

          this.$refs.refLGMapBarcodeDialog01.dialogIsShow = true;

          break;
      }
    },

    callBackMapBarcode(obj) {

    },
    //==================================================================================

    onSaveValidate() {
      return true;
    },
    //========================================================
    onCellClickGrdSearch(_event) {
      this.modelMaster.PK = _event.data.PK;
      this.onUpdMaster("select");
      this.$refs.grdDetailBC.Clear()
    },

    onCellClickGrdDetail(_event) {
      this.modelSearchBC.P_TABLE_MASTER_PK = this.modelMaster.PK,
        this.modelSearchBC.P_TABLE_DETAIL_PK = _event.data.PK;
      this.modelSearchBC.P_TABLE_MASTER_NM = "TLG_GD_REQ_M";
      this.modelSearchBC.P_TABLE_DETAIL_NM = "TLG_GD_REQ_D";
      this.modelSearchBC.P_ITEM_PK = _event.data.REQ_ITEM_PK;
      this.modelSearchBC.P_WH_PK = _event.data.WH_PK;
      this.modelSearchBC.P_LOC_PK = _event.data.TLG_IN_WHLOC_PK;
      this.modelSearchBC.P_LOT_NO = _event.data.LOT_NO;
      this.modelSearchBC.P_PO_NO = _event.data.PO_NO;
      this.modelSearchBC.P_TYPE = "OUT";
      // một số trường hợp là rowstatus là i thì _event.data.PK bị sai định dạng, sai thì k cho chạy loadData
      if (_event.data._rowstatus != "i" && this.typeSite != "ILSHIN") this.$refs.grdDetailBC.loadData();
    },

    onClickLabel(obj) {
      if (this.isPopYN) {
        return
      }
      switch (obj) {
        case 'DELI_TO':
          this.$refs.delitoDialog.dialogIsShow = true;
          break;
        case 'DELI_LOC':
          this.$refs.delitoLocDialog.dialogIsShow = true;
          break;
        case 'DEST_PORT':
          this.$refs.refLogisticCode.dialogIsShow = true;
          this.$refs.refLogisticCode.editable = true;
          this.$refs.refLogisticCode.parentcode = "IEBS0021";
          break;
        case 'SOITEMPRICE_CUST':
          this.$refs.SOItemPrice_CustDialog.dialogIsShow = true;
          break;
      }
    },

    mappingPartner(item) {
      if (item) {
        this.modelMaster.CUST_PK = item.PK;
        this.modelMaster.PARTNER_NAME = item.PARTNER_ID + " - " + item.PARTNER_NAME;
        this.partnerName = item.PARTNER_NAME;
      }
    },
    mappingDeliToLoc(item) {
      if (item) {
        this.modelMaster.DELI_LOC_PK = item.PK;
        this.modelMaster.LOC_NM = item.LOC_NM;
      }
    },

    callBackLogisticCode(obj) {

    },
    receiveData03(data) {
      if (data.length > 0) {
        data.forEach(ee1 => {
          let insertRow = {};
          // TLG_IN_WAREHOUSE_PK, WH_NAME, TLG_IT_ITEM_PK, ITEM_CODE, ITEM_NAME, UOM, STOCK_QTY, LOT_NO, REF_QTY
          // tlg_in_warehouse_pk, wh_name, tlg_it_item_pk, item_code, item_name, uom, stock_qty, lot_no, ref_qty
          insertRow.PK = this._uniqueID();
          insertRow.SEQ = (this.$refs.grdDetail.getDataSource().length + 1);
          insertRow.REF_NO = ee1.LOT_NO;
          insertRow.PO_NO = "";
          insertRow.REQ_ITEM_PK = ee1.TLG_IT_ITEM_PK;
          insertRow.REQ_ITEM_CODE = ee1.ITEM_CODE;
          insertRow.REQ_ITEM_NAME = ee1.ITEM_NAME;
          insertRow.REQ_UOM = ee1.UOM;
          insertRow.ITEM_UOM = ee1.UOM;
          insertRow.REQ_QTY = ee1.STOCK_QTY;
          insertRow.TLG_SA_SALEORDER_D_PK = "";
          insertRow.WH_PK = ee1.TLG_IN_WAREHOUSE_PK;
          insertRow.WH_NAME = ee1.WH_NAME;

          insertRow.ITEM_BC = "";
          insertRow.CUST_ITEM_CODE = "";
          insertRow.CUST_ITEM_NAME = "";
          insertRow.ITEM_QTY = 0;
          insertRow.PACKING_QTY = 0;
          insertRow.UNIT_PRICE = 0;
          insertRow.ITEM_AMOUNT = 0;
          insertRow.VAT_RATE = 0;
          insertRow.VAT_AMOUNT = 0;
          insertRow.TOTAL_AMOUNT = 0;
          insertRow.LOT_NO = "";
          insertRow.GRADE = "";
          insertRow.LOC_NAME = "";
          insertRow.DESCRIPTION = "";
          insertRow.TLG_GD_REQ_M_PK = this.modelMaster.PK;
          insertRow.TABLE_NAME = "";
          insertRow.TABLE_PK = "";
          insertRow.TLG_CO_SALEORDER_D_PK = "";
          insertRow.TLG_SA_SALEORDER_M_PK = "";
          insertRow.TLG_IN_WHLOC_PK = "";
          insertRow.ATT_1 = "";
          insertRow.REF_QTY = "";
          insertRow.REF_QTY_2 = "";
          insertRow.REF_UOM = "";
          insertRow.REF_UOM_2 = "";
          insertRow.EXPIRE_DATE_1 = "";
          insertRow.FREE_QTY_01 = "";
          insertRow.FREE_QTY_02 = "";
          insertRow.FREE_QTY_03 = "";
          insertRow.FREE_CODE_01 = "";
          insertRow.FREE_CODE_02 = "";
          insertRow.FREE_CODE_03 = "";
          insertRow.FREE_DATE_01 = "";
          insertRow.FREE_DATE_02 = "";
          insertRow.FREE_DATE_03 = "";
          insertRow.LIST_ITEM_BC = "";
          this.$refs.grdDetail.addRowStruct(insertRow);
        });
      }
    },
    receiveData02(data) {
      if (data.length > 0) {
        data.forEach(ee1 => {
          let insertRow = {};
          // PO_NO, SO_ITEM_NO, TLG_IT_ITEM_PK, ITEM_CODE, ITEM_NAME, UOM, ORD_QTY, PROD_QTY, REQ_QTY, REQ_BAL_QTY, CURRENT_QTY, TLG_SA_SALEORDER_D_PK, PROD_DATE
          // PO_NO, SO_ITEM_NO, TLG_IT_ITEM_PK, ITEM_CODE, ITEM_NAME, UOM, ORD_QTY, PROD_QTY, REQ_QTY, REQ_BAL, STOCK_BAL, TLG_SA_SALEORDER_D_PK, DESCRIPTION
          insertRow.PK = this._uniqueID();
          insertRow.SEQ = (this.$refs.grdDetail.getDataSource().length + 1);
          insertRow.REF_NO = ee1.SO_ITEM_NO;
          insertRow.PO_NO = ee1.PO_NO;
          insertRow.REQ_ITEM_PK = ee1.TLG_IT_ITEM_PK;
          insertRow.REQ_ITEM_CODE = ee1.ITEM_CODE;
          insertRow.REQ_ITEM_NAME = ee1.ITEM_NAME;
          insertRow.REQ_UOM = ee1.UOM;
          insertRow.ITEM_UOM = ee1.UOM;
          insertRow.REQ_QTY = ee1.REQ_QTY;
          insertRow.TLG_SA_SALEORDER_D_PK = ee1.TLG_SA_SALEORDER_D_PK;

          insertRow.ITEM_BC = "";
          insertRow.CUST_ITEM_CODE = "";
          insertRow.CUST_ITEM_NAME = "";
          insertRow.ITEM_QTY = 0;
          insertRow.PACKING_QTY = 0;
          insertRow.UNIT_PRICE = 0;
          insertRow.ITEM_AMOUNT = 0;
          insertRow.VAT_RATE = 0;
          insertRow.VAT_AMOUNT = 0;
          insertRow.TOTAL_AMOUNT = 0;
          insertRow.LOT_NO = "";
          insertRow.GRADE = "";
          insertRow.WH_PK = "";
          insertRow.WH_NAME = "";
          insertRow.LOC_NAME = "";
          insertRow.DESCRIPTION = "";
          insertRow.TLG_GD_REQ_M_PK = this.modelMaster.PK;
          insertRow.TABLE_NAME = "";
          insertRow.TABLE_PK = "";
          insertRow.TLG_CO_SALEORDER_D_PK = "";
          insertRow.TLG_SA_SALEORDER_M_PK = "";
          insertRow.TLG_IN_WHLOC_PK = "";
          insertRow.ATT_1 = "";
          insertRow.REF_QTY = "";
          insertRow.REF_QTY_2 = "";
          insertRow.REF_UOM = "";
          insertRow.REF_UOM_2 = "";
          insertRow.EXPIRE_DATE_1 = "";
          insertRow.FREE_QTY_01 = "";
          insertRow.FREE_QTY_02 = "";
          insertRow.FREE_QTY_03 = "";
          insertRow.FREE_CODE_01 = "";
          insertRow.FREE_CODE_02 = "";
          insertRow.FREE_CODE_03 = "";
          insertRow.FREE_DATE_01 = "";
          insertRow.FREE_DATE_02 = "";
          insertRow.FREE_DATE_03 = "";
          insertRow.LIST_ITEM_BC = "";
          this.$refs.grdDetail.addRowStruct(insertRow);
        });
      }
    },
    receiveData01(data) {
      if (data.length > 0) {
        data.forEach(ee1 => {
          let insertRow = {};
          // PO_NO, SO_ITEM_NO, TLG_IT_ITEM_PK, ITEM_CODE, ITEM_NAME, UOM, ORD_QTY, PROD_QTY, REQ_QTY, REQ_BAL_QTY, CURRENT_QTY, TLG_SA_SALEORDER_D_PK, PROD_DATE
          insertRow.PK = this._uniqueID();
          insertRow.SEQ = (this.$refs.grdDetail.getDataSource().length + 1);
          insertRow.REF_NO = ee1.SO_ITEM_NO;
          insertRow.PO_NO = ee1.PO_NO;
          insertRow.REQ_ITEM_PK = ee1.TLG_IT_ITEM_PK;
          insertRow.REQ_ITEM_CODE = ee1.ITEM_CODE;
          insertRow.REQ_ITEM_NAME = ee1.ITEM_NAME;
          insertRow.REQ_UOM = ee1.UOM;
          insertRow.ITEM_UOM = ee1.UOM;
          insertRow.REQ_QTY = ee1.REQ_QTY;
          insertRow.TLG_SA_SALEORDER_D_PK = ee1.TLG_SA_SALEORDER_D_PK;

          insertRow.ITEM_BC = "";
          insertRow.CUST_ITEM_CODE = "";
          insertRow.CUST_ITEM_NAME = "";
          insertRow.ITEM_QTY = 0;
          insertRow.PACKING_QTY = 0;
          insertRow.UNIT_PRICE = 0;
          insertRow.ITEM_AMOUNT = 0;
          insertRow.VAT_RATE = 0;
          insertRow.VAT_AMOUNT = 0;
          insertRow.TOTAL_AMOUNT = 0;
          insertRow.LOT_NO = "";
          insertRow.GRADE = "";
          insertRow.WH_PK = "";
          insertRow.WH_NAME = "";
          insertRow.LOC_NAME = "";
          insertRow.DESCRIPTION = "";
          insertRow.TLG_GD_REQ_M_PK = this.modelMaster.PK;
          insertRow.TABLE_NAME = "";
          insertRow.TABLE_PK = "";
          insertRow.TLG_CO_SALEORDER_D_PK = "";
          insertRow.TLG_SA_SALEORDER_M_PK = "";
          insertRow.TLG_IN_WHLOC_PK = "";
          insertRow.ATT_1 = "";
          insertRow.REF_QTY = "";
          insertRow.REF_QTY_2 = "";
          insertRow.REF_UOM = "";
          insertRow.REF_UOM_2 = "";
          insertRow.EXPIRE_DATE_1 = "";
          insertRow.FREE_QTY_01 = "";
          insertRow.FREE_QTY_02 = "";
          insertRow.FREE_QTY_03 = "";
          insertRow.FREE_CODE_01 = "";
          insertRow.FREE_CODE_02 = "";
          insertRow.FREE_CODE_03 = "";
          insertRow.FREE_DATE_01 = "";
          insertRow.FREE_DATE_02 = "";
          insertRow.FREE_DATE_03 = "";
          insertRow.LIST_ITEM_BC = "";
          this.$refs.grdDetail.addRowStruct(insertRow);
        });
      }
    },
    onClickButton(obj) {
      if (obj != 'btnAgreeCF') {
        this.objClick = obj;
      }
      switch (obj) {
        case 'btnSearch':
          this.$refs.grdSearch.loadData();
          break;
        case 'btnAddNewMaster':
          this.onAddNew_Master();
          break;
        case 'btnSaveMaster':
          if (this.onSaveValidate()) {
            let action = "";
            if (!this._hasValue(this.modelMaster.PK)) {
              action = "insert";
            } else {
              action = "update";
            }
            this.onUpdMaster(action);
          }
          break;
        case 'btnDelMaster':
          this.$refs.confirmDialog.showConfirm(this.$t("do_you_want_delete"), "warning");
          break;

        case 'btnSubmit':
          this.submitType = "SUBMIT";
          this.$refs.confirmDialog.showConfirm(this.$t("do_you_want_submit"));
          break;
        case "btnCancel":
          this.submitType = "CANCEL";
          this.$refs.confirmDialog.showConfirm(this.$t("do_you_want_cancel"), "warning");
          break;
        case 'btnAddFreeItem':
          this.onAddFreeItem();
          break;
        case 'btnAddDeliPlan':
          this.onAddDeliPlan();
          break;
        case 'btnAddResult':
          this.objSend = {
            TCO_BUSPARTNER_PK: this.modelMaster.CUST_PK,
            PARTNER_NAME: this.modelMaster.PARTNER_NAME
          }
          this.$refs.refGetItemFromResult.dialogIsShow = true
          break;
        case 'btnSOrder':
          this.objSend = {
            TCO_BUSPARTNER_PK: this.modelMaster.CUST_PK,
            PARTNER_NAME: this.modelMaster.PARTNER_NAME
          }
          this.$refs.refGetItemFromSaleOrder.dialogIsShow = true
          break;
        case 'btnStock':
          this.$refs.refStock.dialogIsShow = true
          break;
        case "btnDeleteDetail":
          this.objClick = "btnDeleteDetail";
          this.$refs.confirmDialog.showConfirm(this.$t("do_you_want_delete"), "warning");
          break;
        case "btnUnDeleteDetail":
          this.$refs.grdDetail.unDeleteRows();
          break;
        case 'btnPrint':
          this.onReport();
          break;
        case 'btnSelectData':
          this.onSelectData();
          break;
        case 'btnViewBarcode':
          if (this._hasValue(this.modelSearchBC.P_TABLE_DETAIL_PK)) {
            this.$refs.refLGMapBarcodeDialog01.modelSearch.P_TABLE_MASTER_PK = this.modelMaster.PK;
            this.$refs.refLGMapBarcodeDialog01.modelSearch.P_TABLE_DETAIL_PK = this.modelSearchBC.P_TABLE_DETAIL_PK;
            this.$refs.refLGMapBarcodeDialog01.modelSearch.P_TABLE_MASTER_NM = "TLG_GD_REQ_M";
            this.$refs.refLGMapBarcodeDialog01.modelSearch.P_TABLE_DETAIL_NM = "TLG_GD_REQ_D";
            this.$refs.refLGMapBarcodeDialog01.modelSearch.P_ITEM_PK = this.modelSearchBC.P_ITEM_PK;
            this.$refs.refLGMapBarcodeDialog01.modelSearch.P_WH_PK = this.modelSearchBC.P_WH_PK;
            this.$refs.refLGMapBarcodeDialog01.modelSearch.P_LOC_PK = this.modelSearchBC.P_LOC_PK;
            this.$refs.refLGMapBarcodeDialog01.modelSearch.P_LOT_NO = this.modelSearchBC.P_LOT_NO;
            this.$refs.refLGMapBarcodeDialog01.modelSearch.P_PO_NO = this.modelSearchBC.P_PO_NO;
            this.$refs.refLGMapBarcodeDialog01.modelSearch.P_TYPE = "OUT";
            this.$refs.refLGMapBarcodeDialog01.dialogIsShow = true;
          }

          break;

        case "btnAgreeCF":
          switch (this.objClick) {
            case "btnSaveMaster":
              let action = "";
              if (!this._hasValue(this.modelMaster.PK)) {
                action = "insert";
              } else {
                action = "update";
              }
              this.onUpdMaster(action);
              break;
            case "btnDelMaster":
              this.onUpdMaster("delete");
              break;
            case "btnDeleteDetail":
              this.$refs.grdDetail.deleteRows();
              break;
            case "btnSubmit":
              this.onProcess("SUBMIT");
              // break; 
              // case "btnCancel":
              //   this.onProcess("CANCEL");
              // break;             
          }
      }
    },
    /*NOTE: */
    async onSubmit(action) {
      const dso = {
        type: "process",
        updpro: "LG_PRO_5010011",
        para: [this.modelMaster.PK],
      };
      let row = await this._dsoCall(dso, action, false);
      if (row) {
        this.showNotification("success", "Information", this.$t("success"));
        this.onUpdMaster("select");
      }
    },

    onProcess() {
      if (this.objClick === 'btnSubmit') {
        this.onSubmit("SUBMIT")
      }

    },

    //==============
    onAddNew_Master() {
      this.modelMaster.PK = "";
      this.modelMaster.SLIP_NO = "***New Voucher***";
      this.modelMaster.REQ_DATE = this._CurrentDate("");
      this.modelMaster.STATUS = "NEW";
      this.modelMaster.REF_NO = "";
      this.modelMaster.CHARGER_PK = this.user.THR_ABEMP_PK;
      this.modelMaster.CHARGER_NM = this.user.USER_NAME;
      this.modelMaster.CUST_PK = "";
      this.modelMaster.PARTNER_NAME = "";
      this.modelMaster.DELI_LOC_PK = "";
      this.modelMaster.LOC_NM = "";
      this.modelMaster.TOTAL_AMOUNT = "0";
      // this.modelMaster.TR_CCY = ""; 
      // this.modelMaster.EX_RATE = ""; 
      this.modelMaster.DESCRIPTION = "";
      // this.modelMaster.OUT_TYPE = ""; 
      this.modelMaster.BOOKING_NO = "";
      this.modelMaster.CONT_NO = "";
      this.modelMaster.SEAL_NO = "";
      this.modelMaster.CLOSING_TIME = "";
      this.modelMaster.VESSEL_NAME = "";
      // this.modelMaster.DEST_PORT = ""; 
      this.modelMaster.ETD = this._CurrentDate("");
      this.modelMaster.ETA = this._CurrentDate("");
      this.modelMaster.TCO_COMPANY_PK = this.modelSearch.P_COMPANY_PK;
      this.modelMaster.TOTAL_REQ_QTY = "0";
      this.modelMaster.STATUS_CODE = "0";
      this.modelMaster.DRIVER_NAME = "";
      this.modelMaster.CONTACT_NO = "";
      try {
        this.$refs.grdDetail.Clear();
      } catch {}
    },

    async onUpdMaster(p_action) {
      let v_masterPK = this.modelMaster.PK;
      this.modelMaster._rowstatus = p_action.toString().toUpperCase();
      const dso = {
        type: "control",
        selpro: "LG_SEL_5010011_1_NOCACHE",
        updpro: "LG_UPD_5010011_1",
        para: [this.modelMaster.PK],
        elname: [
          '_rowstatus', 'PK', 'SLIP_NO', 'REQ_DATE', 'STATUS', 'REF_NO', 'CHARGER_PK', 'CHARGER_NM', 'CUST_PK', 'PARTNER_NAME', 'DELI_LOC_PK', 'LOC_NM', 'TOTAL_AMOUNT', 'TR_CCY', 'EX_RATE', 'DESCRIPTION', 'OUT_TYPE', 'BOOKING_NO', 'CONT_NO', 'SEAL_NO', 'CLOSING_TIME', 'VESSEL_NAME', 'DEST_PORT', 'ETD', 'ETA', 'TCO_COMPANY_PK', 'DRIVER_NAME', 'CONTACT_NO'
        ],
        data: this.modelMaster,
      };
      let rows = await this._dsoCall(dso, p_action, false);
      if (rows) {
        if (p_action == "delete") {
          this.onAddNew_Master();
          let index_grid_left = this.$refs.grdSearch.getDataSource().map(function (e) {
            return e.PK;
          }).indexOf(v_masterPK);
          if (index_grid_left > -1) {
            this.$refs.grdSearch.getDataSource().splice(index_grid_left, 1);
          }
        } else {
          this.modelMaster = {
            ...rows
          };
          if (p_action == 'update' || p_action == 'insert') {
            let newPK = this.modelMaster.PK;
            this.$refs.grdDetail.setValueColumnIfNull("TLG_GD_REQ_M_PK", newPK);
            this.$refs.grdDetail.saveData();
          } else if (p_action == "select") {
            this.$refs.grdDetail.loadData();
          }
        }
      }
    },

    onAddDeliPlan() {
      switch (this.typeSite) {
        case 'ILSHIN':
          this.$refs.refGetSOStock.modelSearch1.P_COMPANY_PK = this.modelSearch.P_COMPANY_PK;
          this.$refs.refGetSOStock.modelSearch1.P_TCO_BUSPARTNER_PK = this.modelMaster.CUST_PK;
          this.$refs.refGetSOStock.modelSearch1.P_PARTNER_NAME = this.modelMaster.PARTNER_NAME;
          this.$refs.refGetSOStock.dialogIsShow = true;
          break;

        default:
          this.$refs.refGetDeliPlan.modelSearch1.P_COMPANY_PK = this.modelSearch.P_COMPANY_PK;
          this.$refs.refGetDeliPlan.modelSearch1.P_TCO_BUSPARTNER_PK = this.modelMaster.CUST_PK;
          this.$refs.refGetDeliPlan.modelSearch1.P_PARTNER_NAME = this.modelMaster.PARTNER_NAME;
          this.$refs.refGetDeliPlan.dialogIsShow = true;
          break;
      }

    },

    //============================================================
    callBackDeliPlan(objData) {
      if (objData) {
        objData.forEach(item => {
          let insertRow = {};
          insertRow.PK = this._uniqueID();
          insertRow.SEQ = (this.$refs.grdDetail.getDataSource().length + 1);
          insertRow.REF_NO = item.SO_ITEM_NO;
          insertRow.REQ_ITEM_PK = item.TLG_IT_ITEM_PK;
          insertRow.REQ_ITEM_CODE = item.STOCK_ITEM_CODE;
          insertRow.ITEM_BC = "";
          insertRow.REQ_ITEM_NAME = item.STOCK_ITEM_NAME;
          insertRow.CUST_ITEM_CODE = "";
          insertRow.CUST_ITEM_NAME = "";
          insertRow.REQ_QTY = (item.BAL_ORD_QTY > item.ORD_QTY) ? item.ORD_QTY : item.BAL_ORD_QTY;
          insertRow.REQ_UOM = item.ORD_UOM;
          insertRow.ITEM_QTY = (item.STOCK_QTY > item.BAL_ST_QTY) ? item.BAL_ST_QTY : item.STOCK_QTY;
          insertRow.ITEM_UOM = item.UOM;
          insertRow.PACKING_QTY = 0;
          insertRow.UNIT_PRICE = item.UNIT_PRICE;
          insertRow.ITEM_AMOUNT = 0;
          insertRow.VAT_RATE = item.VAT_RATE;
          insertRow.VAT_AMOUNT = 0;

          insertRow.TOTAL_AMOUNT = 0;
          insertRow.LOT_NO = item.LOT_NO;
          insertRow.PO_NO = item.PO_NO;
          insertRow.GRADE = item.GRADE;
          insertRow.WH_PK = item.TLG_IN_WAREHOUSE_PK;
          insertRow.WH_NAME = item.WH_NAME;
          insertRow.LOC_NAME = item.LOC_NAME;
          insertRow.DESCRIPTION = item.DESCRIPTION;
          insertRow.TLG_GD_REQ_M_PK = this.modelMaster.PK;
          insertRow.TLG_SA_SALEORDER_D_PK = item.TLG_SA_SALEORDER_D_PK;
          insertRow.TABLE_NAME = item.TABLE_NAME;
          insertRow.TABLE_PK = item.TABLE_PK;
          insertRow.TLG_CO_SALEORDER_D_PK = item.TLG_CO_SALEORDER_D_PK;
          insertRow.TLG_SA_SALEORDER_M_PK = item.TLG_SA_SALEORDER_M_PK;
          insertRow.TLG_IN_WHLOC_PK = item.TLG_IN_WHLOC_PK;
          insertRow.ATT_1 = "";

          insertRow.REF_QTY = item.REF_QTY;
          insertRow.REF_QTY_2 = item.REF_QTY_2;
          insertRow.REF_UOM = item.REF_UOM;
          insertRow.REF_UOM_2 = item.REF_UOM_2;

          insertRow.EXPIRE_DATE_1 = item.EXPIRE_DATE_1;
          insertRow.FREE_QTY_01 = item.STOCK_FREE_QTY_01;
          insertRow.FREE_QTY_02 = item.STOCK_FREE_QTY_02;
          insertRow.FREE_QTY_03 = item.STOCK_FREE_QTY_03;
          insertRow.FREE_CODE_01 = item.FREE_CODE_01;
          insertRow.FREE_CODE_02 = item.FREE_CODE_02;
          insertRow.FREE_CODE_03 = item.FREE_CODE_03;
          insertRow.FREE_DATE_01 = item.FREE_DATE_01;
          insertRow.FREE_DATE_02 = item.FREE_DATE_02;
          insertRow.FREE_DATE_03 = item.FREE_DATE_03;

          insertRow.LIST_ITEM_BC = item.LIST_ITEM_BC;

          this.$refs.grdDetail.addRowStruct(insertRow);
        });
        if (this._hasValue(this.$refs.refGetDeliPlan.ArrayPONo)) {
          this.modelMaster.REF_NO = this.$refs.refGetDeliPlan.ArrayPONo;
        }
      }
    },

    onCheckUpdated(e, colName) {
      if (!this.isPopYN) {
        this.InputProcess(e.data, colName);
      }
    },
    InputProcess_old(item, col) {
      var dAmount = 0,
        dTotalAmount = 0,
        dQuantiy = 0;
      if (col == "IN_QTY" || col == "UNIT_PRICE") {
        dQuantiy = Number(item.IN_QTY);
        if (dQuantiy < 0) {
          this.$refs.alertDialog.showAlert("error", "Error", this.$t("value_must_greater_than_zero"));
          item.IN_QTY = "";
        }
        dAmount = Number(item.IN_QTY) * Number(item.UNIT_PRICE);

        item.ITEM_AMOUNT = dAmount;
      }

    },
    InputProcess(item, col) {
      //----------------------Calculate Amount -----
      if (this.modelOthers.CHK_AUTO == 'Y') {
        if (col == "REQ_QTY" || col == "UNIT_PRICE" || col == "VAT_RATE") {
          let dQuantiy = Number(item.REQ_QTY);
          let dPrice = Number(item.UNIT_PRICE);
          let dAmount = dQuantiy * dPrice;
          let dVATAmount = dAmount * Number(item.VAT_RATE) / 100;
          let dTotalAmount = dAmount + dVATAmount;
          item.ITEM_AMOUNT = dAmount;
          item.VAT_AMOUNT = dVATAmount;
          item.TOTAL_AMOUNT = dTotalAmount;
        } else if (col == "ITEM_AMOUNT") {
          let dVATAmount = Number(item.ITEM_AMOUNT) * Number(item.VAT_RATE) / 100;
          let dTotalAmount = Number(item.ITEM_AMOUNT) + dVATAmount;
          item.VAT_AMOUNT = dVATAmount;
          item.TOTAL_AMOUNT = dTotalAmount;
        } else if (col == "VAT_AMOUNT") {
          let dTotalAmount = Number(item.ITEM_AMOUNT) + Number(item.VAT_AMOUNT);
          item.TOTAL_AMOUNT = dTotalAmount;
        }

        this.TotalAmount();
      }

    },
    //====================================================
    TotalAmount() {
      //---------CALCULATE AMOUNT---------------- 
      let sumAmount = 0;

      for (let i = 0; i < this.$refs.grdDetail.getDataSource().length; i++) {
        sumAmount = sumAmount + Number(this.$refs.grdDetail.getDataSource()[i].TOTAL_AMOUNT);
      }

      this.modelMaster.TOTAL_AMOUNT = sumAmount;
    },

    onSelectData() {
      let arrRowSelected = this.$refs.grdDetail.getSelectRowsData();
      if (arrRowSelected.length == 0) {
        this.$refs.alertDialog.showAlert("warning", "warning", this.$t("please_select_item_first"));
        return;
      } else {
        this.callBackData(arrRowSelected);
      }
    },
    callBackData(_data) {
      this.$emit("callBackData", _data);
      //this.dialogIsShow = false;
    },
    //====================================================

    /*NOTE: */

  }
};
</script>
