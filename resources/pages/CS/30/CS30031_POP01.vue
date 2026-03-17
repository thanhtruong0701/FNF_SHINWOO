<template>
<v-container fluid class="px-0 pt-0" v-resize="onResize">
  <v-dialog id="incoming_instruction" max-width="1500" v-model="dialogIsShow">
    <v-card>
      <v-card-title class="headline primary-gradient white--text py-2">{{ $t('incoming_instruction_entry') }}
        <v-spacer></v-spacer>
        <v-icon dark @click="dialogIsShow = false">mdi-close-thick</v-icon>
      </v-card-title>
      <v-card-text class="pa-0">
        <v-container>
          <v-card class="pa-2 pt-0" v-show="true">
            <v-row justify="end" class="mr-1">
              <v-spacer></v-spacer>
              <v-col cols="2" class="text-right" style="color: red; padding: 0px 0px 0px 0px">
                <Label style="color: red">{{ riMaster.SLIP_STATUS }}</Label>
              </v-col>
              <v-spacer></v-spacer>
              <BaseButton icon_type="process" :btn_text="$t('send_inf')" :disabled="isProcessing" @onclick="onSendInf" v-show="false"  />
              <BaseButton icon_type="process" :btn_text="$t('del_inf')" :disabled="isProcessing" @onclick="onDelInf" v-show="false" />
              <BaseButton icon_type="process" :btn_text="$t('receive_result')" :disabled="isProcessing" @onclick="onReceiveResult" v-show="false"  />
              <BaseButton icon_type="add_new" :btn_text="$t('new')" :disabled="isProcessing" @onclick="newRI" />
              <BaseButton icon_type="save" :btn_text="$t('save')" :disabled="isProcessing" @onclick="saveRI" v-show="riMaster.SLIP_STATUS_CODE != 3" />
              <BaseButton icon_type="confirm" :btn_text="$t('confirm')" :disabled="isProcessing" @onclick="comfirmRI" v-show="riMaster.SLIP_STATUS_CODE != 3" />
              <BaseButton icon_type="cancel" :btn_text="$t('cancel')" :disabled="isProcessing" @onclick="cancelRI" v-show="riMaster.SLIP_STATUS_CODE == 3" />
              <BaseButton icon_type="delete" :btn_text="$t('delete')" :disabled="isProcessing" @onclick="deleteRI" v-show="riMaster.SLIP_STATUS_CODE != 3" />
              <BaseButton icon_type="print" :btn_text="$t('print')" :disabled="isProcessing" @onclick="printRI(2)" />
              <BaseButton icon_type="print" :btn_text="$t('print_pallet')" :disabled="isProcessing" @onclick="onPrintPallet" v-show="riMaster.SLIP_STATUS_CODE == 3" />

							<BaseButton icon_type="print" :btn_text="$t('print_pallet_detail')" :disabled="isProcessing" @onclick="onPrintPalletD" v-show="riMaster.SLIP_STATUS_CODE == 3" />

              <BaseButton icon_type="process" :btn_text="$t('make_rr')" :disabled="!(riMaster.SLIP_STATUS_CODE == '3' && !_hasValue(riMaster.LIST_RR_NO))" @onclick="makeRR" />
              <BaseButton icon_type="view" :btn_text="$t('view_rr')" :disabled="!_hasValue(riMaster.LIST_RR_NO)" @onclick="onViewRR" />

              <BaseInput :label="$t('list_rr_no')" readonly v-model="riMaster.LIST_RR_NO" />
              <BaseDatePicker :label="$t('rr_date')" v-model="riMaster.RR_DATE" />

            </v-row>

            <v-row class="pt-2" align="center" justify="space-between">
              <v-col md="4" class="pt-0">
                <BaseSelect :label="$t('company')" v-model="riMaster.TCO_COMPANY_PK" :lstData="lstCompany" item-text="TEXT" item-value="PK" />
              </v-col>
              <v-col md="2" class="pt-0">
                <BaseSelect :label="$t('biz_center')" v-model="riMaster.TCO_BUSPLACE_PK" :lstData="lstBiz2" item-text="TEXT" item-value="PK" />
              </v-col>
              <v-col md="2" class="pt-0">
                <BaseInput v-model="riMaster.RI_NO" :label="$t('ri_no')" disabled />
              </v-col>
              <v-col md="2" class="pt-0">
                <BaseDatePicker :label="$t('ri_date_star')" v-model="riMaster.RI_DATE" />
              </v-col>
              <v-col md="2" class="pt-0">
                <BaseInput v-model="riMaster.RO_NO" :label="$t('ro_no')" @click="ShowRONO" readonly>
                  <template v-slot:append>
                    <BaseButton icon_type="find" onlyIcon @onclick="ShowRONO" />
                  </template>
                </BaseInput>
              </v-col>
            </v-row>
            <v-row class="pt-0" align="center" justify="space-between">
              <v-col md="2" class="pt-0">
                <BaseInput v-model="riMaster.BL_NO" :label="$t('bl_no')" disabled />
              </v-col>
              <v-col md="2" class="pt-0">
                <BaseDatePicker :label="$t('ro_date')" v-model="riMaster.RO_DATE" :disabled="true" />
              </v-col>
              <v-col md="2" class="pt-0">
                <BaseDatePicker :label="$t('incomping_plan_date')" v-model="riMaster.INCOME_PLAN_DATE" disabled />
              </v-col>
              <v-col md="2" class="pt-0">
                <BaseSelect :label="$t('partner_type')" v-model="riMaster.PARTNER_TYPE" :lstData="lstPartnerType" item-text="NAME" item-value="CODE" disabled />
              </v-col>
              <v-col md="2" class="pt-0">
                <BaseSelect :label="$t('origin')" v-model="riMaster.ORIGIN" :lstData="lstOrigin" item-text="NAME" item-value="CODE" disabled />
              </v-col>
              <v-col md="2" class="pt-0">
                <BaseInput v-model="riMaster.PARTNER_NAME" :label="$t('consignor')" disabled />
              </v-col>
            </v-row>
            <v-row class="pt-0" align="center" justify="space-between">
              <v-col md="2" class="pt-0">
                <BaseInput v-model="riMaster.TRUCK_NO" :label="$t('truck_or_container')" disabled />
              </v-col>
              <v-col md="2" class="pt-0">
                <BaseInput v-model="riMaster.CARTON_QTY" :label="$t('carton_qty')" disabled />
              </v-col>
              <v-col md="2" class="pt-0">
                <BaseInput v-model="riMaster.ADDRESS" :label="$t('address')" disabled />
              </v-col>
              <v-col md="2" class="pt-0">
                <BaseInput v-model="riMaster.CONSIG_PIC_NAME" :label="$t('consignor_pic')" disabled />
              </v-col>
              <v-col md="2" class="pt-0">
                <BaseInput v-model="riMaster.CONTACT_NO" :label="$t('contact_no')" disabled />
              </v-col>
              <v-col md="1" class="pt-0">
                <BaseSelect :label="$t('storage_type_star')" v-model="riMaster.STORAGE_TYPE" :lstData="lstStorageType" item-text="NAME" item-value="CODE" />
              </v-col>
              <v-col md="1" class="pt-0">
                <BaseSelect :label="$t('incoming_status')" v-model="riMaster.INCOME_STATUS" :lstData="lstIncomingStatus" item-text="NAME" item-value="CODE" readonly />
              </v-col>

            </v-row>
            <v-row class="pt-0" align="center" justify="space-between">
              <v-col md="2" class="pt-0">
                <BaseInput v-model="riMaster.INSPECTOR_NAME" :label="$t('inspector')" readonly>
                  <template v-slot:append>
                    <BaseButton icon_type="find" onlyIcon @onclick="onShowEmpMap" />
                  </template>
                </BaseInput>
              </v-col>
              <v-col md="1" class="pt-0">
                <v-row justify="end" class="mr-1">
                  <BaseButton icon_type="save" :btn_text="$t('save')" :disabled="isProcessing" @onclick="onUpdateMaster" />
                </v-row>
              </v-col>
              <v-col md="1" class="pt-0">
                <BaseSelect :label="$t('item_service_yn')" v-model="riMaster.TCS_ITEM_YN" :lstData="lstYesNo" item-text="NAME" item-value="CODE" />
              </v-col>
              <v-col md="4" class="pt-0">
                <BaseInput v-model="riMaster.DESCRIPTION" :label="$t('remark')" />
              </v-col>

              <v-col md="2" class="pt-0">
                <BaseSelect :label="$t('dock_no')" v-model="riMaster.DOCK_NO" :lstData="lstDockNo" item-text="NAME" item-value="CODE" />
              </v-col>

              <v-col md="2" class="pt-0">
                <BaseInput v-model="riMaster.SEAL_NO" :label="$t('seal_no')" />
              </v-col>

            </v-row>
            <v-row class="pt-0" align="center" justify="space-between">
              <v-col md="4" class="pt-0">

              </v-col>
              <v-col md="1" class="pt-0">
                <BaseDatePicker v-model="riMaster.R_FR_DT" :label="$t('from_date')" />
              </v-col>
              <v-col md="1" class="pt-0">
                <BaseTimePicker v-model="riMaster.R_FR_TIME" :label="$t('from_time')" />
              </v-col>
              <v-col md="1" class="pt-0">
                <BaseDatePicker v-model="riMaster.R_TO_DT" :label="$t('to_date')" />
              </v-col>
              <v-col md="1" class="pt-0">
                <BaseTimePicker v-model="riMaster.R_TO_TIME" :label="$t('to_time')" />
              </v-col>

              <v-col md="1" class="pt-0">
                <BaseDatePicker v-model="riMaster.T_FR_DT" :label="$t('truck_from_date')" />
              </v-col>
              <v-col md="1" class="pt-0">
                <BaseTimePicker v-model="riMaster.T_FR_TIME" :label="$t('truck_from_time')" />
              </v-col>
              <v-col md="1" class="pt-0">
                <BaseDatePicker v-model="riMaster.T_TO_DT" :label="$t('truck_to_date')" />
              </v-col>
              <v-col md="1" class="pt-0">
                <BaseTimePicker v-model="riMaster.T_TO_TIME" :label="$t('truck_to_time')" />
              </v-col>
            </v-row>
            <v-row class="px-3 py-0" align="center" justify="space-between">
              <v-tabs dark background-color="primary-gradient" class="mb-2" height="35" show-arrows v-model="selectedIndex01" slider-color="white" slider-size="5">
                <v-tab>{{ $t("rr_detail") }} </v-tab>
                <v-tab>{{ $t("service_fee") }} </v-tab>
                <v-tab>{{ $t("handling_worker") }} </v-tab>
              </v-tabs>
            </v-row>
            <v-row v-show="selectedIndex01 == 0" align="center" justify="space-between" class="pt-0">
              <v-col class="pt-0">
                <DataGridView ref="grdRID" :header="header1" sel_procedure="CW_SEL_CS30031_POP01_2_NOCACHE" :filter_paras="filterPara1" upd_procedure="CW_UPD_CS30031_POP01_2" :update_paras="['SEQ', 'CATEROGY', 'ITEM_CODE', 'ITEM_NAME', 'UOM', 'W_COUNT', 'P_COUNT', 'QTY', 'BALANCE', 'LOT_NO', 'EXPIRE_DATE', 'MANUFACT_DATE', 'P_SIZE', 'DESCRIPTION', 'TLG_RO_IN_REQ_M_PK', 'TLG_IT_ITEM_PK', 'TLG_RO_D_PK', 'TLG_RO_IN_REQ_D_PK',]" :max_height="this.windowHeight * 0.2" @is_process="isProcessing = $event" @cellClickData="detailrCellDblClickData" @setDataSource="setDataSourced" />
              </v-col>
            </v-row>

            <v-row v-show="selectedIndex01 == 1" class="pt-0" align="center" justify="space-between">
              <v-col md="12" class="pt-0" align="right" justify="space-between">
                <v-row justify="end" class="mr-1">
                  <BaseButton icon_type="view" :btn_text="$t('truck_in_out_popup')" :disabled="!_hasValue(this.riMaster.TLG_RO_IN_REQ_M_PK)" @onclick="onClickButton('btnPopupTruckInOut4')" />
                  <BaseButton icon_type="add_new" :btn_text="$t('load_from_truck_in_out')" :disabled="!_hasValue(this.riMaster.TLG_RO_IN_REQ_M_PK)" @onclick="onClickButton('btnLoadDetail4')" />
                  <BaseButton icon_type="add_new" :btn_text="$t('btn_add')" :disabled="!_hasValue(this.riMaster.TLG_RO_IN_REQ_M_PK)" @onclick="onClickButton('btnAddNewDetail4')" />
                  <BaseButton icon_type="save" :btn_text="$t('save')" :disabled="!_hasValue(this.riMaster.TLG_RO_IN_REQ_M_PK)" @onclick="onClickButton('btnSaveDetail4')" />
                  <BaseButton icon_type="delete" :btn_text="$t('delete')" :disabled="!_hasValue(this.riMaster.TLG_RO_IN_REQ_M_PK)" @onclick="onClickButton('btnDeleteDetail4')" />
                  <BaseButton icon_type="undelete" :btn_text="$t('un_delete')" :disabled="!_hasValue(this.riMaster.TLG_RO_IN_REQ_M_PK)" @onclick="onClickButton('btnUnDeleteDetail4')" />
                </v-row>
              </v-col>
            </v-row>
            <v-row v-show="selectedIndex01 == 1" class="pt-0" align="center" justify="space-between">
              <v-col md="12" class="pt-0">
                <DataGridView column-resizing-mode="widget" ref="grdDetail04" sel_procedure="CW_SEL_CS30031_POP01_5" upd_procedure="CW_UPD_CS30031_POP01_5" select_mode="MultipleHideBox" :auto_load="false" :max_height="this.windowHeight * 0.16" @row-updated="onCheckUpdated" @cellDblClick="onCellDbClick4" :filter_paras="filterPara2" :update_paras="['PK', 'SEQ', 'CATEROGY', 'TLG_IT_ITEM_PK', 'ITEM_CODE', 'ITEM_NAME', 'UOM', 'S_FR_DT', 'S_FR_TIME', 'S_TO_DT', 'S_TO_TIME', 'QTY', 'UNIT_PRICE', 'AMOUNT', 'DESCRIPTION', 'TLG_RO_IN_REQ_M_PK', 'TLG_TRUCK_IO_E_PK']" :header="header2" />
              </v-col>
            </v-row>

            <v-row v-show="selectedIndex01 == 2" class="pt-0" align="center" justify="space-between">
              <v-col md="1" class="pt-0">
                <BaseSelect :label="$t('handling_item')" v-model="riMaster.TCS_ITEM_PK" :lstData="lstTCSITEM" item-text="ITEM_CODE" item-value="PK" />
              </v-col>
              <v-col md="2" class="pt-0">
                <BaseInput v-model="riMaster.TOTAL_QTY0" :label="$t('sum_ro_do_qty')" number="3" readonly />
              </v-col>
              <v-col md="2" class="pt-0">
                <BaseInput v-model="TT_HANDLING_QTY" :label="$t('sum_handling_qty')" number="3" readonly />
              </v-col>

              <v-col md="3" class="pt-0" align="right" justify="space-between">
                <BaseInput v-model="MANAGER_NAME" :label="$t('manager_confirm')" readonly>
                  <template v-slot:append>
                    <BaseButton icon_type="find" onlyIcon @onclick="onShowManager" />
                    <BaseButton icon_type="reset" onlyIcon @onclick="onClearManager" />
                    <BaseButton icon_type="set" onlyIcon @onclick="onSetManager" />
                  </template>

                </BaseInput>
              </v-col>
              <v-col md="4" class="pt-0" align="right" justify="space-between">
                <v-row justify="end" class="mr-1">
                  <BaseButton icon_type="add_new" :btn_text="$t('btn_add')" :disabled="false" @onclick="onClickButton('btnAddNewMapEmp')" />
                  <BaseButton icon_type="save" :btn_text="$t('save')" :disabled="false" @onclick="onClickButton('btnSaveMapEmp')" />
                  <BaseButton icon_type="delete" :btn_text="$t('delete')" :disabled="false" @onclick="onClickButton('btnDeleteMapEmp')" />
                  <BaseButton icon_type="undelete" :btn_text="$t('un_delete')" :disabled="false" @onclick="onClickButton('btnUnDeleteMapEmp')" />
                </v-row>
              </v-col>
            </v-row>

            <v-row v-show="selectedIndex01 == 2" class="px-2 py-0" align="center" justify="space-between">
              <v-col md="12" class="pt-0">

                <DataGridView column-resizing-mode="widget" ref="grdEmpMap1" sel_procedure="CW_SEL_EMP_MAP_V2_1" upd_procedure="CW_UPD_EMP_MAP_V2_1" select_mode="MultipleHideBox" :auto_load="false" :max_height="limitHeight / 3" @row-updated="onEmpMapCheckUpdated" @setDataSource="onAfterLoadEmpMap()" :filter_paras="filterPara3" :update_paras="['SEQ', 'PK', 'TABLE_NAME', 'TABLE_PK', 'THR_EMPLOYEE_PK', 'EMP_ID', 'EMP_NAME', 'TCS_ITEM_PK', 'HANDLING_QTY', 'ALLOCATE_PERCENT', 'PAY_RATIO', 'MANAGER_PK', 'MANAGER_ID', 'MANAGER_NAME', 'DESCRIPTION', 'TCO_COMPANY_PK', 'TCO_BUSPLACE_PK']" :header="header3" />
              </v-col>
            </v-row>

            <v-row class="pt-0">
              <v-col md="1" class="pt-0">
                <v-row justify="begin" class="mr-1">
                  <BaseButton icon_type="process" :btn_text="$t('update_seq')" :disabled="isProcessing" @onclick="onUpdateSeq" />
                </v-row>
              </v-col>
              <v-col md="1" class="pt-0">
                <BaseDatePicker :label="$t('expire_date')" v-model="setExpireDate">
                  <template v-slot:append>
                    <BaseButton icon_type="set" onlyIcon @onclick="onExpireDate" />
                  </template>
                </BaseDatePicker>
              </v-col>
              <v-col md="1" class="pt-0">
                <BaseDatePicker :label="$t('manufact_date')" v-model="setManufactDate">
                  <template v-slot:append>
                    <BaseButton icon_type="set" onlyIcon @onclick="onManufactDate" />
                  </template>
                </BaseDatePicker>
              </v-col>
              <v-col md="2" class="pt-0" align="right" justify="space-between">
                <BaseInput v-model="TCS_ITEM_NM" :label="$t('item_service')" readonly @keyPressEnter="onSearchAll">
                  <template v-slot:append>
                    <BaseButton icon_type="find" onlyIcon @onclick="onShowItemService" />
                    <BaseButton icon_type="reset" onlyIcon @onclick="onClearItemService" />
                    <BaseButton icon_type="set" onlyIcon @onclick="onSetItemService" />
                  </template>

                </BaseInput>
              </v-col>
              <v-col md="1" class="pt-0" align="right" justify="space-between">
                <v-row justify="begin" class="mr-1">
                  <BaseButton icon_type="save" :btn_text="$t('update_item_service')" :disabled="riMaster.SLIP_STATUS_CODE != '3'" @onclick="saveItemService" />
                </v-row>
              </v-col>
              <v-spacer></v-spacer>
              <v-col md="5" class="pt-0">
                <v-row justify="end">
                  <BaseButton icon_type="search" :btn_text="$t('search_all')" :disabled="isProcessing" @onclick="onSearchAll" />
                  <BaseButton icon_type="edit" :btn_text="$t('update_pallet')" :disabled="isProcessing" @onclick="onUpdatePallet" />
                  <BaseButton icon_type="add_new" :btn_text="$t('add_all')" :disabled="riMaster.SLIP_STATUS_CODE == 3" @onclick="addNewMappingAll" />
                  <BaseButton icon_type="add_new" :btn_text="$t('new')" :disabled="riMaster.SLIP_STATUS_CODE == 3" @onclick="addNewMapping" />
                  <BaseButton icon_type="save" :btn_text="$t('save')" :disabled="riMaster.SLIP_STATUS_CODE == 3" @onclick="saveMapping" />
                  <BaseButton icon_type="delete" :btn_text="$t('delete')" :disabled="riMaster.SLIP_STATUS_CODE == 3" @onclick="delMapping" />
                </v-row>
              </v-col>
            </v-row>
            <v-row class="pt-0">
              <v-col class="pt-0">
                <DataGridView ref="grdRIMapping" :header="header4" sel_procedure="CW_SEL_CS30031_POP01_3" :filter_paras="filterPara4" upd_procedure="CW_UPD_CS30031_POP01_3" :update_paras="['SEQ', 'RI_NO', 'STORAGE_TYPE', 'STRG_NAME', 'LOCATION_ID', 'PALLET_NO', 'CATEROGY', 'ITEM_CODE', 'ITEM_NAME', 'UOM', 'W_COUNT', 'P_COUNT', 'QTY', 'LOT_NO', 'EXPIRE_DATE', 'MANUFACT_DATE', 'P_SIZE', 'DESCRIPTION', 'TLG_RO_IN_REQ_M_PK', 'TLG_RO_IN_REQ_D_PK', 'TLG_RO_IN_REQ_DD_PK', 'TLG_IT_ITEM_PK', 'TLG_WMS_LOCATION_PK', 'TLG_IN_STORAGE_PK', 'STORAGE_TYPE', 'PLT_TYPE', 'TCS_ITEM_PK', 'TCS_ITEM_NM', 'LOCATION_ID_MOD',]" select_mode="Multiple" :max_height="this.windowHeight * 0.25" @is_process="isProcessing = $event" @setDataSource="setDataSourcedMapping" @cellDblClick="onCellDbClick" />
              </v-col>
            </v-row>

            <Modal ref="roNO" width="1200px" :title="$t('ro_no')" @close="ronoClose">
              <template v-slot:header> </template>
              <template v-slot:body>
                <v-row>
                  <v-col cols="6">
                    <v-card>
                      <v-card-text>
                        <v-row>
                          <v-col cols="12">
                            <BaseSelect :label="$t('company')" v-model="roCompany" :lstData="lstCompany" item-text="TEXT" item-value="PK" />
                          </v-col>
                          <v-col cols="12">
                            <BaseSelect :label="$t('biz_center')" v-model="roBizCenter" :lstData="lstBiz3" item-text="TEXT" item-value="PK" />
                          </v-col>

                          <v-col cols="12">
                            <BaseInput v-model="roNo" :label="$t('ro_no')" @keyPressEnter="searcRoNo" />
                          </v-col>

                          <v-col cols="12">
                            <BaseDatePicker :label="$t('ro_date_from')" v-model="roDateForm" />
                          </v-col>
                          <v-col cols="12">
                            <BaseDatePicker :label="$t('ro_date_to')" v-model="roDateTo" />
                          </v-col>
                          <v-col cols="12">
                            <BaseInput v-model="roConsignor" :label="$t('consignor')" @keyPressEnter="searcRoNo" />
                          </v-col>
                        </v-row>

                        <v-row justify="end" style="margin-top: 10px">
                          <BaseButton icon_type="search" :btn_text="$t('search')" @onclick="searcRoNo" />
                        </v-row>

                        <v-row style="margin-top: 20px">
                          <v-col>
                            <DataGridView ref="grdRoNo" :header="header5" sel_procedure="CW_SEL_CS30031_POP01_01_1" :filter_paras="filterPara5" :max_height="200" @cellDblClickData="roNOCellDblClickData" @is_process="isProcessing = $event" />
                          </v-col>
                        </v-row>
                      </v-card-text>
                    </v-card>
                  </v-col>
                  <v-col cols="6">
                    <v-row style="margin-top: 20px">
                      <v-col>
                        <DataGridView ref="grdRoNoDetail" :header="header6" sel_procedure="CW_SEL_CS30031_POP01_01_2" :filter_paras="filterPara6" :max_height="600" select_mode="Multiple" @is_process="isProcessing = $event" />
                      </v-col>
                    </v-row>
                  </v-col>
                </v-row>
              </template>
            </Modal>

            <Modal ref="location" width="1000px" :title="$t('location')" mode="No" @close="locationClose">
              <template v-slot:body>
                <v-row>
                  <v-spacer></v-spacer>
                  <BaseButton icon_type="search" :btn_text="$t('search')" @onclick="$refs.grdLocation.loadData()" />
                </v-row>
                <v-row>
                  <v-col cols="3" class="pt-0">
                    <BaseSelect :label="$t('storage_type')" v-model="locatoinStorageType" :lstData="lstStorageType" item-text="NAME" item-value="CODE" readonly />
                  </v-col>
                  <v-col cols="3" class="pt-0">
                    <BaseSelect :label="$t('type')" v-model="locationFilterPK" :lstData="locationFilter" item-text="NAME" item-value="CODE" />
                  </v-col>
                  <v-col cols="6" class="pt-0">
                    <BaseInput v-model="locatoinItemName" :label="$t('item_name')" />
                  </v-col>
                </v-row>
                <v-row>
                  <v-col cols="6" class="pt-0">
                    <BaseInput v-model="locatoinStorageName" :label="$t('storage_name')" />
                  </v-col>
                  <v-col cols="6" class="pt-0">
                    <BaseInput v-model="locatoinLocID" :label="$t('loc_id')" />
                  </v-col>
                </v-row>
                <v-row style="margin-top: 20px">
                  <v-col>
                    <DataGridView ref="grdLocation" :header="header7" sel_procedure="LG_SEL_COMM_LOCATION_V3" :filter_paras="filterPara7" :max_height="300" @is_process="isProcessing = $event" @cellDblClickData="locationCellDblClickData2" />
                  </v-col>
                </v-row>
              </template>
            </Modal>

            <AlertDialog ref="alertDialog" />
            <ConfirmDialog ref="confirmDialog" :dialogInfo="[$t('do_you_want_delete')]" @onConfirm="onDelete()" />
            <ConfirmDialog ref="confirmDialog4" :dialogInfo="[$t('do_you_want_delete')]" @onConfirm="onDeleteMapping()" />
            <ConfirmDialog ref="confirmDialog2" :dialogInfo="[$t('do_you_want_confirm_this_slip')]" @onConfirm="onCONFIRM()" />
            <ConfirmDialog ref="confirmDialog3" :dialogInfo="[$t('do_you_want_cancel_this_slip')]" @onConfirm="onCANCEL()" />
            <ConfirmDialog ref="confirmDialog5" :dialogInfo="[$t('do_you_want_cancel_this_slip')]" @onConfirm="onMakeRR()" />
            <ConfirmDialog ref="confirmDialog6" :dialogInfo="[$t('do_you_want_update_item_service')]" @onConfirm="onUpdateItemService()" />

            <ConfirmDialog ref="confirmDialogSaveMaster" :dialogInfo="[$t('do_you_want_save_data')]" @onConfirm="onSaveMaster()" />
            <ConfirmDialog ref="confirmDialogSaveDetail" :dialogInfo="[$t('do_you_want_save_detail')]" @onConfirm="onSaveDetail()" />

						<ConfirmDialog ref="confirmDialogPrintDetail" :dialogInfo="[$t('do_you_want_print_selected_label')]" @onConfirm="onPrintPalletDetail()" />

            <confirm-dialog ref="confirmDialogAll" @onConfirm="onClickButton('btnAgreeCF')"></confirm-dialog>
            <view-r-r-dialog ref="refViewRRDialog" @callBackData="callBackDataPop02" />
            <c-w-emp-map ref="refCWEmpMapDialog" @callBackData="callBackDataPop02" />
            <viewpallet ref="refViewPallet" @callBackData="callBackDataPop02" />
            <free-item2-dialog ref="refFreeItem2Dialog" @callBackData="callBackFreeItem2"></free-item2-dialog>
            <free-item-dialog ref="refFreeItemDialog" @callBackData="callBackFreeItem"></free-item-dialog>

            <employee-dialog ref="refEmployeeDialog" @callBackData="callBackMapEmp"></employee-dialog>

          </v-card>
        </v-container>
      </v-card-text>
    </v-card>
  </v-dialog>
  <truckinoutentry ref="refTruckInOutEntry" />

  <v-dialog eager v-model="isTruckIODialogIsShow" max-width="1300">
    <v-card>
      <v-card-title class="headline primary-gradient white--text py-2">{{ $t('truck_in_out') }}
        <v-spacer></v-spacer>
        <v-icon dark @click="isTruckIODialogIsShow = false">mdi-close-thick</v-icon>
      </v-card-title>
      <truckinoutinquiry ref="refTruckInOutInquiry" v-if="true"> </truckinoutinquiry>
    </v-card>
  </v-dialog>
</v-container>
</template>

<script>
import DefaultLayout from "@/components/control/DefaultLayout";
import Col16Layout from "@/components/control/Col16Layout";

import Col26Layout from "@/components/control/Col26Layout";
import Col36Layout from "@/components/control/Col36Layout";
import AlertDialog from "@/components/dialog/AlertDialog";
import ConfirmDialog from "@/components/dialog/ConfirmDialog";
import ViewRRDialog from "@/pages/CS/30/CS30031_POP02";
import viewpallet from "@/pages/CS/30/CS30031_POP03";
import CWEmpMap from "@/components/dialog/CWEmployeeMapp";

import FreeItem2Dialog from '@/pages/CS/30/CS30010_POP03';
import FreeItemDialog from '@/pages/CS/30/CS30010_POP02';

import truckinoutentry from "@/pages/CS/91/CS91020_POP01";
import truckinoutinquiry from "@/pages/CS/91/CS91020";

import EmployeeDialog from "@/components/dialog/EmployeeDialog";

export default {
  layout: "default",
  middleware: "user",
  props: ["PK"],
  components: {
    DefaultLayout,
    AlertDialog,
    ConfirmDialog,
    Col16Layout,
    Col26Layout,
    Col36Layout,
    ViewRRDialog,
    CWEmpMap,
    viewpallet,
    FreeItemDialog,
    FreeItem2Dialog,
    truckinoutentry,
    truckinoutinquiry,
    EmployeeDialog
  },
  data: () => ({
    header1: [],
    header2: [],
    header3: [],
    header4: [],
    header5: [],
    header6: [],
    header7: [],
    header8: [],
    header9: [],
    isTruckIODialogIsShow: false,
    isRefresh: 0,
    dialogIsShow: false,
    layoutData: null,

    lstCompany: [],
    lstBiz: [],
    lstBiz2: [],
    pCompanyPK: null,
    pBizCenterPK: null,

    lstStatus: [],
    lstPartnerType: [],
    lstOrigin: [],
    lstIncomingType: [],
    lstIncomingStatus: [],
    lstStorageType: [],
    lstPalletType: [],
    lstDockNo: [],
    lstYesNo: [],
    lstTCSITEM: [],

    riMaster: {
      _rowstatus: "",
      TLG_RO_IN_REQ_M_PK: "",
      TCO_COMPANY_PK: "",
      TCO_BUSPLACE_PK: "",
      TCO_BUSPARTNER_PK: "",
      RI_NO: "",
      RI_DATE: null,
      RO_NO: "",
      BL_NO: "",
      RO_DATE: null,
      INCOME_PLAN_DATE: null,
      PARTNER_TYPE: "",
      ORIGIN: "",
      PARTNER_NAME: "",
      TRUCK_NO: "",
      CARTON_QTY: "",
      ADDRESS: "",
      CONSIG_PIC_NAME: "",
      STORAGE_TYPE: "",
      DESCRIPTION: "",
      CONTACT_NO: "",
      INCOME_STATUS: "",
      SLIP_STATUS: "",
      TLG_RO_M_PK: "",
      SLIP_STATUS_CODE: "",
      LIST_RR_NO: "",
      RR_DATE: "",
      INSPECTOR_NAME: "",
      DOCK_NO: "",
      SEAL_NO: "",
      R_FR_DT: "",
      R_FR_TIME: "",
      R_TO_DT: "",
      R_TO_TIME: "",
      TCS_ITEM_YN: "",
      T_FR_DT: "",
      T_FR_TIME: "",
      T_TO_DT: "",
      T_TO_TIME: "",
      TCS_ITEM_PK: "",
      TOTAL_QTY1: 0,
      TOTAL_QTY2: 0,
      TOTAL_QTY3: 0,
      TOTAL_QTY4: 0,
      TOTAL_QTY5: 0,
      TOTAL_QTY6: 0,
      TOTAL_QTY0: 0
    },

    TCS_ITEM_NM: "",
    TCS_ITEM_PK: "",

    MANAGER_NAME: "",
    MANAGER_ID: "",
    MANAGER_PK: "",
    TT_HANDLING_QTY: 0,

    objClick: "",
    cellDblClickGrdDetail: {},

    riDetailData: {
      TLG_RO_IN_REQ_D_PK: ""
    },
    showMapping: false,

    pdStorageTpe: null,
    pdExprireDT: null,
    pdManuDT: null,

    saveAfterContinuedialogInfo: [],
    lstBiz3: [],
    roCompany: null,
    roBizCenter: null,
    roNo: null,
    roDateForm: null,
    roDateTo: null,
    roConsignor: null,

    roNoData: {
      TLG_RO_M_PK: 0,
    },

    setExpireDate: null,
    setManufactDate: null,

    locationPartnerPK: null,
    locationITemPK: null,
    locatoinStorageType: null,
    locatoinStorageName: null,
    locatoinItemName: null,
    locatoinLocID: null,
    locationFilterPK: null,
    locationFilter: [],
    reloadRI: false,
    reloadRIMapping: true,
    isSearchAll: "0",
    selectedIndex01: 0,

		listDetailPK: ""
  }),
  computed: {
		filterPara1(){ return [this.riMaster.TLG_RO_IN_REQ_M_PK] },
		filterPara2(){ return [this.riMaster.TLG_RO_IN_REQ_M_PK] },
		filterPara3(){ return ['TLG_RO_RESULT_M', this.riMaster.TLG_RO_IN_REQ_M_PK] },
		filterPara4(){ return [this.riDetailData.TLG_RO_IN_REQ_D_PK, this.riMaster.TLG_RO_IN_REQ_M_PK, this.isSearchAll] },
		filterPara5(){ return [this.roCompany, this.roBizCenter, this.roNo, this.roDateForm, this.roDateTo, this.roConsignor,] },
		filterPara6(){ return [this.roNoData.TLG_RO_M_PK] },
		filterPara7(){ return [this.riMaster.TCO_BUSPLACE_PK, this.locatoinStorageType, this.locatoinStorageName, this.locatoinLocID, this.locatoinItemName, this.locationFilterPK, this.locationITemPK, this.locationPartnerPK, this.riMaster.TLG_RO_M_PK] },
    user() {
      return this.$store.getters["auth/user"];
    },
    cwCommonParam() {
      return {
        ...this.$store.getters["auth/cwCommonParam"]
      }
    },
    limitHeight() {
      return this.windowHeight - 520;
    },
  },

  mounted() {

  },
  created() {
    /*TODO: */
    this.lstYesNo = [{
      CODE: "Y",
      NAME: "YES"
    }, {
      CODE: "N",
      NAME: "NO"
    }];
    this.bodyInnit();
    //this.onLoadTruckInOutEntry();
  },
  watch: {
    dialogIsShow(val) {
      if (val) {
        this.isRefresh = 0;
        this.selectedIndex01 = 0;
        if (!this._hasValue(this.riMaster.TLG_RO_IN_REQ_M_PK)) {
          this.newRI();
        } else {

          this.$nextTick(() => {
            this.onControlRI();
          });

        }
      } else {
        this.riMaster.TLG_RO_IN_REQ_M_PK = "";
        //this.$refs.grdDetail01.Clear();
        this.$emit("callBackData", this.isRefresh);
      }
    },

    pCompanyPK(value) {

    },
    "riMaster.TCO_COMPANY_PK"(val) {
      this.loadBizCenter2();
    },
    roCompany(val) {
      this.loadBizCenter3();
    },

    "riDetailData.TLG_RO_IN_REQ_D_PK"(val) {
      if (val) {
        this.showMapping = true;
        this.$refs.grdRIMapping.loadData();
      } else {
        this.showMapping = false;
        this.$refs.grdRIMapping.Clear();
      }
    },
    isTruckIODialogIsShow(val) {
      if (val == false) {
        //alert(this.$refs.refTruckInOutInquiry.isRefresh);
        if (this.$refs.refTruckInOutInquiry.isRefresh == 1) {
          this.$refs.grdDetail04.loadData();
        }
      }
    },
    "riMaster.TCS_ITEM_PK"(val) {
      this.onChangeTCSITEM();
    }
  },
  methods: {
    async bodyInnit() {
      this.isProcessing = true;
      let param = [this.user.PK];
      const dso = {
        type: "list",
        selpro: "SYS_SEL_LIST_COMPANY",
        para: param,
      };
      this.lstCompany = await this._dsoCall(dso, "select", false);

      this.isProcessing = false;

      this.pCompanyPK = this.user.TCO_COMPANY_PK;
      if (!this.pCompanyPK) {
        if (this.lstCompany.length > 0) {
          this.pCompanyPK = this.lstCompany[0].PK;
        }
      }

      this.riMaster.TCO_COMPANY_PK = this.pCompanyPK;
      this.roCompany = this.pCompanyPK;

      let lstCommoncode = await this._getCommonCode2(
        ["CODC0010", "LGCM0210", "CS0002", "CS0001", "CS0004", "LGIN0220", "CS0024", "CS0023", "CS0028", "CS0029", "CS0030"],
        this.user.TCO_COMPANY_PK
      );
      this.lstPartnerType = lstCommoncode[0];
      this.lstOrigin = lstCommoncode[1];
      this.lstIncomingType = lstCommoncode[2];
      this.lstIncomingStatus = lstCommoncode[3];
      this.lstStatus = lstCommoncode[4];
      this.lstStorageType = lstCommoncode[5];
      this.locationFilter = lstCommoncode[6];
      this.lstPalletType = lstCommoncode[7];
      this.lstDockNo = lstCommoncode[8];
      this.lstDockNo.unshift({
        CODE: "",
        NAME: ""
      });

      //truck in out--------

      this.$refs.refTruckInOutEntry.lstIOType = lstCommoncode[9];
      this.$refs.refTruckInOutEntry.lstSlipStatus = lstCommoncode[10];

      const dso2 = {
        type: "list",
        selpro: "CW_SEL_CS91020_0_NOCACHE",
        para: [this.user.PK],
      };
      let result = await this._dsoCall(dso2, "select", false);
      this.$refs.refTruckInOutEntry.P_TRUCK_GROUP = result[0].TRUCK_GROUP;
      //--------------------

      this.CW_SEL_TCS_ITEM_LIST(['UOM', '']);
      setTimeout(() => {
        this.initHeader();
      }, 100); // đợi mất thằng lst loopkup chạy xong thì render header
    },
    initHeader() {
      this.header1 = [ 
      	{ dataField: 'SEQ', caption: this.$t('seq'), allowEditing: false, },
      	{ dataField: 'CATEROGY', caption: this.$t('category'), allowEditing: false, },
      	{ dataField: 'ITEM_CODE', caption: this.$t('item_code'), allowEditing: false, },
      	{ dataField: 'ITEM_NAME', caption: this.$t('item_name'), allowEditing: false, },
      	{ dataField: 'UOM', caption: this.$t('uom'), allowEditing: false, },
      	{ dataField: 'W_COUNT', caption: this.$t('w_count'), allowEditing: false, formatFloat: this.cwCommonParam.CW_F_NUM1, },
      	{ dataField: 'P_COUNT', caption: this.$t('p_count'), allowEditing: false, formatFloat: this.cwCommonParam.CW_F_NUM2 },
      	{ dataField: 'QTY', caption: this.$t('qty'), allowEditing: false, formatFloat: this.cwCommonParam.CW_F_NUM3, },
      	{ dataField: 'BALANCE', caption: this.$t('balance'), allowEditing: false, formatFloat: this.cwCommonParam.CW_F_NUM2 },
      	{ dataField: 'LOT_NO', caption: this.$t('lot_no'), allowEditing: false, },
      	{ dataField: 'EXPIRE_DATE', caption: this.$t('expire_date'), allowEditing: false, dataType: 'date', },
      	{ dataField: 'MANUFACT_DATE', caption: this.$t('manufact_date'), allowEditing: false, dataType: 'date', },
      	{ dataField: 'P_SIZE', caption: this.$t('size'), allowEditing: false, },
      	{ dataField: 'DESCRIPTION', caption: this.$t('description'), allowEditing: true, },
      	{ dataField: 'TLG_RO_IN_REQ_M_PK', caption: this.$t('tlg_ro_in_req_m_pk'), visible: false, },
      	{ dataField: 'TLG_IT_ITEM_PK', caption: this.$t('tlg_it_item_pk'), visible: false, },
      	{ dataField: 'TLG_RO_D_PK', caption: this.$t('tlg_ro_d_pk'), visible: false, },
      	{ dataField: 'TLG_RO_IN_REQ_D_PK', caption: this.$t('tlg_ro_in_req_d_pk'), visible: false, }, 
      ]
      this.header2 = [  
      	{ dataField: 'SEQ',caption: this.$t('seq'), allowEditing: false, formatFloat:'0' }, 
      	{ dataField: 'CATEROGY',caption: this.$t('service_group'), allowEditing: false },  
      	{ dataField: 'ITEM_CODE',caption: this.$t('service_id'), allowEditing: false },  
      	{ dataField: 'ITEM_NAME',caption: this.$t('service_name'), allowEditing: false },  
      	{ dataField: 'UOM',caption: this.$t('unit'), allowEditing: false},
      	{ dataField: 'S_FR_DT',  caption: this.$t('from_dt') , allowEditing: true, dataType: 'date'},
      	{ dataField: 'S_FR_TIME',  caption: this.$t('from_time') , allowEditing: true, dataType: 'time'},
      	{ dataField: 'S_TO_DT',  caption: this.$t('to_date') , allowEditing: true, dataType: 'date'},
      	{ dataField: 'S_TO_TIME',  caption: this.$t('to_time') , allowEditing: true, dataType: 'time'},
      	{ dataField: 'QTY',caption: this.$t('qty'), allowEditing: true, formatFloat:'2' },
      	{ dataField: 'UNIT_PRICE',caption: this.$t('unit_price'), allowEditing: true, formatFloat:'0', visible: false},
      	{ dataField: 'AMOUNT',caption: this.$t('amount'), allowEditing: true, formatFloat:'0', visible: false,
      		calculateCellValue: function (rowData) {
      		return rowData.UNIT_PRICE * rowData.QTY;
      		},
      	},
      	{ dataField: 'TRUCK_IN_OUT_NO',caption: this.$t('truc_in_out_no'), allowEditing: false },
      	{ dataField: 'DESCRIPTION',caption: this.$t('remark'), allowEditing: true }
      ]
      this.header3 = [
      	{dataField: 'SEQ',caption: this.$t('seq'), allowEditing: true }, 
      	{dataField: 'PK',caption: 'PK', allowEditing: false, visible: false },  
      	{dataField: 'TABLE_NAME',caption: 'TABLE_NAME', allowEditing: false, visible: false },   
      	{dataField: 'TABLE_PK',caption: 'TABLE_PK', allowEditing: false, visible: false }, 
      	{dataField: 'THR_EMPLOYEE_PK',caption: 'THR_EMPLOYEE_PK', allowEditing: false, visible: false },    
      	{dataField: 'EMP_ID',caption: this.$t('employee_id'), allowEditing: false },   
      	{dataField: 'EMP_NAME',caption: this.$t('employee_name'), allowEditing: false }, 
      	{dataField: 'TCS_ITEM_PK',caption:  this.$t('handling_item'), allowEditing: false,
      		lookup: { dataSource: this.lstTCSITEM, displayExpr:'ITEM_CODE', valueExpr: 'PK' } 
      	}, 
      	{dataField: 'ALLOCATE_PERCENT',caption: this.$t('handling_rate'), allowEditing: true, formatFloat: 0 },
      	{dataField: 'HANDLING_QTY',caption: this.$t('ro_do_qty'), allowEditing: false, formatFloat: 3 },                                  
      	{dataField: 'PAY_RATIO',caption: this.$t('pay_ratio'), allowEditing: true, formatFloat: 0 },
      	{dataField: 'TT_HANDLING_QTY',caption: this.$t('handling_qty'), allowEditing: false, formatFloat: 3 },    
      	{dataField: 'MANAGER_PK',caption: 'MANAGER_PK', allowEditing: false, visible: false },  
      	{dataField: 'MANAGER_ID',caption: 'MANAGER_ID', allowEditing: false, visible: false },  
      	{dataField: 'MANAGER_NAME',caption: this.$t('manager_name'), allowEditing: false },                                   
      	{dataField: 'DESCRIPTION',caption: this.$t('remark'), allowEditing: true },
      	{dataField: 'TCO_COMPANY_PK',caption: 'TCO_COMPANY_PK', allowEditing: false, visible: false },  
      	{dataField: 'TCO_BUSPLACE_PK',caption: 'TCO_BUSPLACE_PK', allowEditing: false, visible: false },                                                                                                   
      ]
      this.header4 = [ 
      	{ dataField: 'SEQ', caption: this.$t('seq'), allowEditing: true, formatFloat: '0', },
      	{ dataField: 'RI_NO', caption: this.$t('ri_no'), allowEditing: false, },
      	{ dataField: 'STORAGE_TYPE', caption: this.$t('storage_type'), allowEditing: false, lookup: { dataSource: this.lstStorageType, displayExpr: 'NAME', valueExpr: 'CODE', }, },
      	{ dataField: 'STRG_NAME', caption: this.$t('strg_name'), allowEditing: false, dataType: 'popup' },
      	{ dataField: 'LOCATION_ID_MOD', caption: this.$t('location_id'), allowEditing: true, },
      	{ dataField: 'LOCATION_ID', caption: this.$t('location_id'), allowEditing: false, visible: false },
      	{ dataField: 'PALLET_NO', caption: this.$t('pallet_no'), allowEditing: false, fixed:true }, 
      	{ dataField: 'PLT_TYPE',caption: this.$t('pallet_type'), allowEditing: true , bgColor: '#FFFF00', lookup: { dataSource: this.lstPalletType, displayExpr: 'NAME', valueExpr: 'CODE', } },
      	{ dataField: 'CONS_BARCODE', caption: this.$t('cons_pallet_no'), allowEditing: false },
      	{ dataField: 'CATEROGY', caption: this.$t('category'), allowEditing: false, },
      	{ dataField: 'ITEM_CODE', caption: this.$t('item_code'), allowEditing: false, },
      	{ dataField: 'ITEM_NAME', caption: this.$t('item_name'), allowEditing: false, },
      	{ dataField: 'UOM', caption: this.$t('uom'), allowEditing: false, },
      	{ dataField: 'W_COUNT', caption: this.$t('w_count'), allowEditing: false, formatFloat: this.cwCommonParam.CW_F_NUM1 },
      	{ dataField: 'P_COUNT', caption: this.$t('p_count'), allowEditing: true, formatFloat: this.cwCommonParam.CW_F_NUM2 },
      	{ dataField: 'QTY', caption: this.$t('qty'), allowEditing: false, formatFloat: this.cwCommonParam.CW_F_NUM3 }, 
      	{ dataField: 'PACKING_WEIGHT',caption: this.$t('packing_weight'), allowEditing: false, formatFloat:  this.cwCommonParam.CW_F_NUM3 },
      	{ dataField: 'LOT_NO', caption: this.$t('lot_no'), allowEditing: false, },
      	{ dataField: 'GRADE', caption: this.$t('grade'), allowEditing: false, },
      	{ dataField: 'EXPIRE_DATE', caption: this.$t('expire_date'), allowEditing: true, dataType: 'date', },
      	{ dataField: 'MANUFACT_DATE', caption: this.$t('manufact_date'), allowEditing: true, dataType: 'date', },
      	{ dataField: 'P_SIZE', caption: this.$t('p_size'), allowEditing: true, }, 
      	{ dataField: 'TCS_ITEM_NM',  caption: this.$t('tcs_item_name') , allowEditing: false },
      	{ dataField: 'DESCRIPTION', caption: this.$t('description'), allowEditing: true, },
      	{ dataField: 'INF_RESULT', caption: this.$t('inf_result'), allowEditing: false, },
      	{ dataField: 'SYNC_WCS_YN', caption: this.$t('sync_wms_yn'), allowEditing: false, },
      	{ dataField: 'SYNC_WCS_DATE', caption: this.$t('sync_wms_date'), allowEditing: false, },
      	{ dataField: 'TLG_RO_IN_REQ_M_PK', caption: this.$t('tlg_ro_in_req_m_pk'), visible: false, },
      	{ dataField: 'TLG_RO_IN_REQ_D_PK', caption: this.$t('tlg_ro_in_req_d_pk'), visible: false, },
      	{ dataField: 'TLG_RO_IN_REQ_DD_PK', caption: this.$t('tlg_ro_in_req_dd_pk'), visible: false, },
      	{ dataField: 'TLG_IT_ITEM_PK', caption: this.$t('tlg_it_item_pk'), visible: false, },
      	{ dataField: 'TLG_WMS_LOCATION_PK', caption: this.$t('tlg_wms_location_pk'), visible: false, },
      	{ dataField: 'TLG_IN_STORAGE_PK', caption: this.$t('tlg_in_storage_pk'), visible: false, }, 
      ]
      this.header5 = [ 
      	{ dataField: 'TCO_COMPANY_PK', caption: this.$t('tco_company_pk'), visible: false, },
      	{ dataField: 'TCO_BUSPLACE_PK ', caption: this.$t('tco_busplace_pk '), visible: false, },
      	{ dataField: 'RO_NO', caption: this.$t('ro_no'), allowEditing: false, },
      	{ dataField: 'BL_NO', caption: this.$t('bl_no'), allowEditing: false, },
      	{ dataField: 'RO_DATE', caption: this.$t('ro_date'), allowEditing: false, dataType: 'date', },
      	{ dataField: 'INCOME_PLAN_DATE', caption: this.$t('income_plan_date'), allowEditing: false, dataType: 'date', },
      	{ dataField: 'PARTNER_TYPE', caption: this.$t('partner_type'), allowEditing: false, visible: false, },
      	{ dataField: 'ORIGIN', caption: this.$t('origin'), allowEditing: false, },
      	{ dataField: 'PARTNER_NAME', caption: this.$t('partner_name'), allowEditing: false, },
      	{ dataField: 'TRUCK_NO', caption: this.$t('truck_no'), allowEditing: false, },
      	{ dataField: 'CARTON_QTY', caption: this.$t('carton_qty'), allowEditing: false, },
      	{ dataField: 'ADDRESS', caption: this.$t('address'), allowEditing: false, },
      	{ dataField: 'CONSIG_PIC_NAME', caption: this.$t('consig_pic_name'), allowEditing: false, },
      	{ dataField: 'DESCRIPTION', caption: this.$t('description'), allowEditing: false, },
      	{ dataField: 'CONTACT_NO', caption: this.$t('contact_no'), allowEditing: false, },
      	{ dataField: 'INCOME_STATUS', caption: this.$t('income_status'), allowEditing: true, },
      	{ dataField: 'TLG_RO_M_PK', caption: this.$t('tlg_ro_m_pk'), allowEditing: true, visible: false, }, 
      ]
      this.header6 = [ 
      	{ dataField: 'SEQ', caption: this.$t('seq'), allowEditing: false, },
      	{ dataField: 'GRP_NM', GRP_NM: this.$t('tco_busplace_pk '), allowEditing: false, },
      	{ dataField: 'ITEM_CODE', caption: this.$t('item_code'), allowEditing: false, },
      	{ dataField: 'ITEM_NAME', caption: this.$t('item_name'), allowEditing: false, },
      	{ dataField: 'UOM', caption: this.$t('uom'), allowEditing: false, },
      	{ dataField: 'W_COUNT', caption: this.$t('w_count'), allowEditing: false, formatFloat: this.cwCommonParam.CW_F_NUM1, },
      	{ dataField: 'P_COUNT', caption: this.$t('p_count'), allowEditing: false, formatFloat: this.cwCommonParam.CW_F_NUM2, },
      	{ dataField: 'QTY', caption: this.$t('qty'), allowEditing: false, formatFloat: this.cwCommonParam.CW_F_NUM3, },
      	{ dataField: 'BALANCE', caption: this.$t('balance'), allowEditing: false, },
      	{ dataField: 'LOT_NO', caption: this.$t('lot_no'), allowEditing: false, },
      	{ dataField: 'EXPIRE_DATE', caption: this.$t('expire_date'), allowEditing: false, dataType: 'date', },
      	{ dataField: 'MANUFACT_DATE', caption: this.$t('manufact_date'), allowEditing: false, dataType: 'date', },
      	{ dataField: 'P_SIZE', caption: this.$t('p_size'), allowEditing: false, },
      	{ dataField: 'TLG_RO_M_PK', caption: this.$t('tlg_ro_m_pk'), visible: false, },
      	{ dataField: 'TLG_RO_D_PK', caption: this.$t('tlg_ro_d_pk'), visible: false, },
      	{ dataField: 'TLG_IT_ITEM_PK', caption: this.$t('tlg_it_item_pk'), visible: false, }, 
      ]
      this.header7 = [ 
      	{ dataField: 'LOCATION_ID', caption: this.$t('location_id'), allowEditing: false, },
      	{ dataField: 'STATUS', caption: this.$t('status'), allowEditing: false, },
      	{ dataField: 'STORAGE_TYPE_NM', caption: this.$t('storage_type_nm'), allowEditing: false, },
      	{ dataField: 'STRG_ID', caption: this.$t('strg_id'), allowEditing: false, },
      	{ dataField: 'STRG_NAME', caption: this.$t('strg_name'), allowEditing: false, },
      	{ dataField: 'STORAGE_TYPE', caption: this.$t('storage_type'), allowEditing: false, },
      	{ dataField: 'STOCK_QTY', caption: this.$t('stock_qty'), allowEditing: false, formatFloat: 0, },
      	{ dataField: 'BOOK_QTY', caption: this.$t('book_qty'), allowEditing: false, formatFloat: 0, },
      	{ dataField: 'INCOMING_PLAN_DATE', caption: this.$t('incoming_plan_date'), allowEditing: false, },
      	{ dataField: 'TLG_IN_STORAGE_PK', caption: this.$t('tlg_in_storage_pk'), allowEditing: false, visible: false, },
      	{ dataField: 'LOCATION_PK', caption: this.$t('location_pk'), allowEditing: false, visible: false, }, 
      ]
    },

    onCellDbClick4(_event) {
      switch (_event.column.dataField) {
        case 'TRUCK_IN_OUT_NO':
          if (this._hasValue(_event.data.TLG_TRUCK_IO_M_PK)) {
            this.$refs.refTruckInOutEntry.riMaster01.PK = _event.data.TLG_TRUCK_IO_M_PK;
            this.$refs.refTruckInOutEntry.dialogIsShow = true;
          }
          break;
      }
    },

    onCheckUpdated(e, colName) {
      let item = e.data;
      if (colName == "S_FR_DT" || colName == "S_FR_TIME" || colName == "S_TO_DT" || colName == "S_TO_TIME") {
        if (this._hasValue(item.S_FR_DT) && this._hasValue(item.S_FR_TIME) && this._hasValue(item.S_TO_DT) && this._hasValue(item.S_TO_TIME)) {
          let from_dt = new Date(item.S_FR_DT.substring(0, 4) + '-' + item.S_FR_DT.substring(4, 6) + '-' + item.S_FR_DT.substring(6, 8) + 'T' + item.S_FR_TIME);
          let to_dt = new Date(item.S_TO_DT.substring(0, 4) + '-' + item.S_TO_DT.substring(4, 6) + '-' + item.S_TO_DT.substring(6, 8) + 'T' + item.S_TO_TIME);
          let diffTime = Math.abs(to_dt - from_dt);
          let qty = diffTime / (1000 * 60 * 60);
          item.QTY = qty.toFixed(2);
        }
      }
    },

    onSearchAll() {
      this.isSearchAll = "1";
      this.$refs.grdRIMapping.loadData();

    },
    async loadBizCenter2() {
      this.isProcessing = true;
      let param = [this.riMaster.TCO_COMPANY_PK];
      const dso = {
        type: "grid",
        selpro: "LG_SEL_WMS_BIZ",
        para: param,
      };
      this.lstBiz2 = await this._dsoCall(dso, "select", false);

      this.isProcessing = false;
    },

    async loadBizCenter3() {
      this.isProcessing = true;
      let param = [this.roCompany];
      const dso = {
        type: "grid",
        selpro: "LG_SEL_WMS_BIZ",
        para: param,
      };
      this.lstBiz3 = await this._dsoCall(dso, "select", false);

      this.isProcessing = false;
    },
    onUpdateSeq() {
      // for(let i = 0; i < this.$refs.grdDetail01.getDataSource().length; i++){
      //   this.$refs.grdDetail01.getDataSource()[i].SEQ = i + 1 ;
      // }  
      this.$refs.grdRIMapping.autoMakeSEQ('SEQ', 1);
    },

    onUpdatePallet() {
      this.$refs.refViewPallet.modelSearch.P_RO_NO = this.riMaster.RO_NO;
      this.$refs.refViewPallet.dialogIsShow = true;
    },
    onCellDbClick(_event) {
      this.cellDblClickGrdDetail = _event;
      this.objClick = _event.column.dataField;

      switch (_event.column.dataField) {
        case "PALLET_NO":
          if (this._hasValue(_event.data.PALLET_NO)) {
            this.$refs.refViewPallet.modelSearch.P_PALLET_NO = _event.data.PALLET_NO;
            this.$refs.refViewPallet.modelSearch.P_RO_NO = this.riMaster.RO_NO;
            this.$refs.refViewPallet.dialogIsShow = true;
          }
          break;
        case "TCS_ITEM_NM":
          this.$refs.refFreeItem2Dialog.P_TCO_COMPANY_PK = this.riMaster.TCO_COMPANY_PK;
          this.$refs.refFreeItem2Dialog.P_TCO_BUSPLACE_PK = this.riMaster.TCO_BUSPLACE_PK;
          this.$refs.refFreeItem2Dialog.P_TCO_BUSPARTNER_PK = this.riMaster.TCO_BUSPARTNER_PK;
          this.$refs.refFreeItem2Dialog.P_PRICE_DATE = this.riMaster.RI_DATE;
          this.$refs.refFreeItem2Dialog.dialogIsShow = true;
          break;
        case "STRG_NAME":
          this.openLocation(_event);
          break;
        case "STORAGE_TYPE":
          this.openLocation(_event);
          break;
      }
    },

    onShowItemService() {
      this.objClick = 'TCS_ITEM_NM_M';
      this.$refs.refFreeItem2Dialog.P_TCO_COMPANY_PK = this.riMaster.TCO_COMPANY_PK;
      this.$refs.refFreeItem2Dialog.P_TCO_BUSPLACE_PK = this.riMaster.TCO_BUSPLACE_PK;
      this.$refs.refFreeItem2Dialog.P_TCO_BUSPARTNER_PK = this.riMaster.TCO_BUSPARTNER_PK;
      this.$refs.refFreeItem2Dialog.P_PRICE_DATE = this.riMaster.RR_DATE;
      this.$refs.refFreeItem2Dialog.dialogIsShow = true;
    },
    onClearItemService() {
      this.TCS_ITEM_PK = "";
      this.TCS_ITEM_NM = "";
    },
    onSetItemService() {
      this.$refs.grdRIMapping.setCellSelected("TCS_ITEM_PK", this.TCS_ITEM_PK);
      this.$refs.grdRIMapping.setCellSelected("TCS_ITEM_NM", this.TCS_ITEM_NM);
    },

    callBackFreeItem2(item) {
      if (item) {
        if (this.objClick == 'TCS_ITEM_NM') {
          this.$refs.grdRIMapping.setCellValue("TCS_ITEM_PK", item.TLG_IT_ITEM_PK, this.cellDblClickGrdDetail.data.TLG_RO_IN_REQ_DD_PK, "TLG_RO_IN_REQ_DD_PK");
          this.$refs.grdRIMapping.setCellValue("TCS_ITEM_NM", item.ITEM_CODE + '-' + item.ITEM_NAME, this.cellDblClickGrdDetail.data.TLG_RO_IN_REQ_DD_PK, "TLG_RO_IN_REQ_DD_PK");
        } else if (this.objClick == 'TCS_ITEM_NM_M') {
          this.TCS_ITEM_PK = item.TLG_IT_ITEM_PK;
          this.TCS_ITEM_NM = item.ITEM_CODE + '-' + item.ITEM_NAME;
        }
      }
    },

    onShowEmpMap() {
      if (!this._hasValue(this.riMaster.TLG_RO_IN_REQ_M_PK)) {
        return;
      }
      this.$refs.refCWEmpMapDialog.NOTES = this.$t('ri_no') + this.riMaster.RI_NO;
      this.$refs.refCWEmpMapDialog.TABLE_NAME = 'TLG_RO_IN_REQ_M';
      this.$refs.refCWEmpMapDialog.TABLE_PK = this.riMaster.TLG_RO_IN_REQ_M_PK;
      this.$refs.refCWEmpMapDialog.dialogIsShow = true;
    },

    masterCellDblClickData(data) {
      this.updateRI();
    },
    addNew() {
      this.$refs.masterLayout.showDetail(); // TEST
    },
    updateRI() {
      if (this.$refs.grdRI.getSelectRowsData().length > 0) {
        let row = this.$refs.grdRI.getSelectRowsData()[0];
        this.riMaster.TLG_RO_IN_REQ_M_PK = row.PK;

        this.$refs.masterLayout.showDetail();

        this.$nextTick(() => {
          this.onControlRI();
        });
      }

      //PK
    },

    callBackDataPop02(obj) {
      if (obj == 1) {
        //this.isRefresh = 1;
        this.onControlRI();

      }
    },

    /*NOTE: */
    async onUpdateMaster() {
      const dso = {
        type: "process",
        updpro: "CW_PRO_CS30031_POP01_1",
        para: ['UPDATE',
          this.riMaster.TLG_RO_IN_REQ_M_PK,
          this.riMaster.DESCRIPTION,
          this.riMaster.DOCK_NO,
          this.riMaster.SEAL_NO,
          this.riMaster.R_FR_DT,
          this.riMaster.R_FR_TIME,
          this.riMaster.R_TO_DT,
          this.riMaster.R_TO_TIME,
          this.riMaster.TCS_ITEM_YN,
          this.riMaster.T_FR_DT,
          this.riMaster.T_FR_TIME,
          this.riMaster.T_TO_DT,
          this.riMaster.T_TO_TIME
        ],
      };
      let row = await this._dsoCall(dso, 'UPDATE', false);
      if (row) {
        this.showNotification("success", "Information", this.$t("success"));
      }
    },

    /*---Tab Handling Worker----*/
    onChangeTCSITEM() {
      let tcsitem = this.lstTCSITEM.find(x => x["PK"] === this.riMaster.TCS_ITEM_PK);
      if (tcsitem) {
        switch (tcsitem.TOTAL_QTY_SEQ) {
          case 1:
            this.riMaster.TOTAL_QTY0 = this.riMaster.TOTAL_QTY1;
            break;
          case 2:
            this.riMaster.TOTAL_QTY0 = this.riMaster.TOTAL_QTY2;
            break;
          case 3:
            this.riMaster.TOTAL_QTY0 = this.riMaster.TOTAL_QTY3;
            break;
          case 4:
            this.riMaster.TOTAL_QTY0 = this.riMaster.TOTAL_QTY4;
            break;
          case 5:
            this.riMaster.TOTAL_QTY0 = this.riMaster.TOTAL_QTY5;
            break;
          case 6:
            this.riMaster.TOTAL_QTY0 = this.riMaster.TOTAL_QTY6;
            break;
        }
        if (this.$refs.grdEmpMap1.getDataSource().length > 0) {
          this.onProcessQty3();
        }
      }

    },

    callBackMapEmp(objData) {
      if (objData) {
        if (this.objClick == "EMP_NAME") {
          objData.forEach(item => {
            let insertRow = {};
            insertRow.PK = this._uniqueID();
            insertRow.SEQ = this.$refs.grdEmpMap1.getDataSource().length + 1;
            insertRow.TABLE_NAME = 'TLG_RO_RESULT_M';
            insertRow.TABLE_PK = this.riMaster.TLG_RO_IN_REQ_M_PK;
            insertRow.THR_EMPLOYEE_PK = item.PK;
            insertRow.EMP_ID = item.EMP_ID;
            insertRow.EMP_NAME = item.FULL_NAME;
            insertRow.TCS_ITEM_PK = this.riMaster.TCS_ITEM_PK;
            insertRow.HANDLING_QTY = 0;
            insertRow.ALLOCATE_PERCENT = 0;
            insertRow.PAY_RATIO = 100;
            insertRow.MANAGER_PK = this.MANAGER_PK;
            //insertRow.MANAGER_ID = this.MANAGER_ID;  
            insertRow.MANAGER_NAME = this.MANAGER_NAME;
            insertRow.DESCRIPTION = "";
            insertRow.TCO_COMPANY_PK = this.riMaster.TCO_COMPANY_PK;
            insertRow.TCO_BUSPLACE_PK = this.riMaster.TCO_BUSPLACE_PK;
            this.$refs.grdEmpMap1.addRowStruct(insertRow);
          });
          this.onProcessQty();
        } else if (this.objClick == "MANAGER_NAME") {
          this.MANAGER_PK = objData.PK;
          this.MANAGER_ID = objData.EMP_ID;
          this.MANAGER_NAME = objData.FULL_NAME;
        }
      }
    },

    onAfterLoadEmpMap() {
      let rows = this.$refs.grdEmpMap1.getDataSource().length;
      let tt_handling_qty = 0;
      let tt_qty = 0;
      for (let i = 0; i < rows; i++) {
        tt_handling_qty = Number(this.$refs.grdEmpMap1.getDataSource()[i].HANDLING_QTY) * Number(this.$refs.grdEmpMap1.getDataSource()[i].PAY_RATIO) / 100;
        this.$refs.grdEmpMap1.getDataSource()[i].TT_HANDLING_QTY = tt_handling_qty;
				tt_qty = tt_qty + tt_handling_qty;
      }
      this.TT_HANDLING_QTY = tt_qty;
    },

    onEmpMapCheckUpdated(e, colName) {
      let item = e.data;
      if (colName == "ALLOCATE_PERCENT") {
        this.onProcessQty2(item);
      }
      if (colName == "PAY_RATIO") {
        this.onAfterLoadEmpMap();
      }

      //this.onAfterLoadEmpMap();
    },

    onProcessQty() {
      let rows = this.$refs.grdEmpMap1.getDataSource().length;
      let rate = Math.round(100 / rows, 0);
      let end_rate = 100 - (rows - 1) * rate;
      let qty = ((this.riMaster.TOTAL_QTY0 * rate) / 100).toFixed(3);
      let end_qty = this.riMaster.TOTAL_QTY0 - ((rows - 1) * qty);
      for (let i = 0; i < rows - 1; i++) {
        this.$refs.grdEmpMap1.getDataSource()[i].ALLOCATE_PERCENT = rate;
        this.$refs.grdEmpMap1.setCellValue("HANDLING_QTY", qty, this.$refs.grdEmpMap1.getDataSource()[i].PK);
      }
      this.$refs.grdEmpMap1.getDataSource()[rows - 1].ALLOCATE_PERCENT = end_rate;
      this.$refs.grdEmpMap1.setCellValue("HANDLING_QTY", qty, this.$refs.grdEmpMap1.getDataSource()[rows - 1].PK);
      this.onAfterLoadEmpMap();
    },
    onProcessQty2(item) {
      let rows = this.$refs.grdEmpMap1.getDataSource().length;
      item.HANDLING_QTY = ((Number(this.riMaster.TOTAL_QTY0) * Number(item.ALLOCATE_PERCENT)) / 100).toFixed(3);
      let rate = 0;
      let qty = 0;

      for (let i = 0; i < rows - 1; i++) {
        rate = rate + Number(this.$refs.grdEmpMap1.getDataSource()[i].ALLOCATE_PERCENT);
        qty = qty + Number(this.$refs.grdEmpMap1.getDataSource()[i].HANDLING_QTY);
      }

      let end_rate = 100 - rate;
      let end_qty = Number(this.riMaster.TOTAL_QTY0) - qty;

      this.$refs.grdEmpMap1.getDataSource()[rows - 1].ALLOCATE_PERCENT = end_rate;
      //this.$refs.grdEmpMap1.getDataSource()[rows - 1].HANDLING_QTY = end_qty;
      this.$refs.grdEmpMap1.setCellValue("HANDLING_QTY", end_qty, this.$refs.grdEmpMap1.getDataSource()[rows - 1].PK);

      this.onAfterLoadEmpMap();

    },
    onProcessQty3() {
      let rows = this.$refs.grdEmpMap1.getDataSource().length;
      let total_qty = 0;
      let qty = 0;

      for (let i = 0; i < rows - 1; i++) {

        qty = ((Number(this.riMaster.TOTAL_QTY0) * Number(this.$refs.grdEmpMap1.getDataSource()[i].ALLOCATE_PERCENT)) / 100).toFixed(3);
        this.$refs.grdEmpMap1.getDataSource()[i].HANDLING_QTY = qty;
        this.$refs.grdEmpMap1.setCellValue("TCS_ITEM_PK", this.riMaster.TCS_ITEM_PK, this.$refs.grdEmpMap1.getDataSource()[i].PK);
        total_qty = Number(total_qty) + Number(qty);
      }
      let end_qty = Number(this.riMaster.TOTAL_QTY0) - Number(total_qty);

      this.$refs.grdEmpMap1.getDataSource()[rows - 1].HANDLING_QTY = end_qty;
      this.$refs.grdEmpMap1.setCellValue("TCS_ITEM_PK", this.riMaster.TCS_ITEM_PK, this.$refs.grdEmpMap1.getDataSource()[rows - 1].PK);

      this.onAfterLoadEmpMap();

    },

    onShowManager() {
      this.objClick = 'MANAGER_NAME';
      this.$refs.refEmployeeDialog.dialogIsShow = true;
      this.$refs.refEmployeeDialog.multiSelectMode = false;
    },
    onClearManager() {
      this.MANAGER_PK = "";
      this.MANAGER_ID = "";
      this.MANAGER_NAME = "";
    },
    onSetManager() {
      this.$refs.grdEmpMap1.setCellSelected("MANAGER_PK", this.MANAGER_PK);
      this.$refs.grdEmpMap1.setCellSelected("MANAGER_NAME", this.MANAGER_NAME);
    },

    //SHOW POPUP
    async onControlRI(type = "select") {
      await this._clearCache("N");
      if (type == "update") {
        if (this.riMaster.TLG_RO_IN_REQ_M_PK) {
          this.riMaster._rowstatus = "UPDATE";
        } else {
          this.riMaster._rowstatus = "INSERT";
        }
        this.isRefresh = 1;
      }

      if (type == "delete") {
        this.riMaster._rowstatus = "DELETE";
        this.isRefresh = 1;
      }

      const dso = {
        type: "control",
        selpro: "CW_SEL_CS30031_POP01_1",
        updpro: " CW_UPD_CS30031_POP01_1",
        para: [this.riMaster.TLG_RO_IN_REQ_M_PK],
        elname: [
          "_rowstatus",
          "TLG_RO_IN_REQ_M_PK",
          "TCO_COMPANY_PK",
          "TCO_BUSPLACE_PK ",
          "RI_NO",
          "RI_DATE",
          "RO_NO",
          "BL_NO",
          "RO_DATE",
          "INCOME_PLAN_DATE",
          "PARTNER_TYPE",
          "ORIGIN",
          "PARTNER_NAME",
          "TRUCK_NO",
          "CARTON_QTY",
          "ADDRESS",
          "CONSIG_PIC_NAME",
          "STORAGE_TYPE",
          "DESCRIPTION",
          "CONTACT_NO",
          "INCOME_STATUS",
          "SLIP_STATUS",
          "TLG_RO_M_PK",
          "DOCK_NO",
          "SEAL_NO",
          "R_FR_DT",
          "R_FR_TIME",
          "R_TO_DT",
          "R_TO_TIME",
          "TCS_ITEM_YN",
          "T_FR_DT",
          "T_FR_TIME",
          "T_TO_DT",
          "T_TO_TIME",
        ],
        data: this.riMaster,
      };
      //"update"
      let row = await this._dsoCall( dso, type == "select" ? "select" : "update", false );
      if (row) {
        this.riMaster = {
          ...row,
        };
        this.riDetailData = {
          TLG_RO_IN_REQ_D_PK: "",
        };
        if (type === "select") {
          this.$refs.grdRID.loadData();
          this.$refs.grdDetail04.loadData();
          this.$refs.grdEmpMap1.loadData();

          if (!this._hasValue(this.riMaster.TCS_ITEM_PK)) {
            this.riMaster.TCS_ITEM_PK = this.lstTCSITEM[0].PK;
          }
          this.onChangeTCSITEM();

        } else if (type === "update") {
          //update parent pk  all row
          let newPK = this.riMaster.TLG_RO_IN_REQ_M_PK;
          this.$refs.grdRID.setValueColumnIfNull("TLG_RO_IN_REQ_M_PK", newPK);
          this.$refs.grdRID.saveData();
        } else if (type === "delete") {
          //update status   all row
          //this.$refs.grdStorage.saveData()          
          this.newRI();
          // this.riMaster.TLG_RO_IN_REQ_M_PK = "";
          // this.$refs.grdRID.Clear();
          // this.$refs.masterLayout.hideDetail();
        }
      }
    },
    setDataSourced() {
      if (this.reloadRIMapping == true) {
        if (this.$refs.grdRID.getDataSource().length > 0) {
          this.riDetailData = this.$refs.grdRID.getDataSource()[0];
        }
      } else {
        this.reloadRIMapping = true;
        this.$refs.grdRIMapping.reFresh();
      }
    },

    newRI() {
      this.riClose(false);
    },
    onSaveMaster() {
      this.onControlRI("update");
    },
    saveRI() {
      if (this.riMaster.RI_DATE) {
        this.$refs.confirmDialogSaveMaster.dialogIsShow = true; 
      } else {
        this.$refs.alertDialog.showAlert( "warning", "warning", this.$t("pls_input_ri_date") );
      }
    },
    comfirmRI() {
      this.$refs.confirmDialog2.dialogIsShow = true;
    },
    cancelRI() {
      this.$refs.confirmDialog3.dialogIsShow = true;
    },
    deleteRI() {
      this.$refs.confirmDialog.dialogIsShow = true;
    },
    onDelete() {
      this.onControlRI("delete");
    },
    async onCONFIRM() {
      const dso = {
        type: "process",
        updpro: "CW_PRO_CS30031_CONFIRM",
        para: ["CONFIRM", this.riMaster.TLG_RO_IN_REQ_M_PK],
      };
      const result = await this._dsoCall(dso, "process", false);
      if (result != undefined) {
        this.isRefresh = 1;
        this.onControlRI();
      }
    },
    async onCANCEL() {
      const dso = {
        type: "process",
        updpro: "CW_PRO_CS30031_CONFIRM",
        para: ["CANCEL", this.riMaster.TLG_RO_IN_REQ_M_PK],
      };
      const result = await this._dsoCall(dso, "process", false);
      if (result != undefined) {
        this.isRefresh = 1;
        this.onControlRI();
      }
    },

    async onSendInf() {
      const dso = {
        type: "process",
        updpro: "WCS_RI_SYNC ",
        para: [this.riMaster.TLG_RO_IN_REQ_M_PK],
      };
      const result = await this._dsoCall(dso, "process", false);
      if (result != undefined) {
        //this.isRefresh = 1;
        //this.onControlRI();
      }
    },
    async onDelInf() {
      const dso = {
        type: "process",
        updpro: "WCS_RI_SYNC_DEL",
        para: [this.riMaster.TLG_RO_IN_REQ_M_PK],
      };
      const result = await this._dsoCall(dso, "process", false);
      if (result != undefined) {
        //this.isRefresh = 1;
        //this.onControlRI();
      }
    },
    async onReceiveResult() {
      const dso = {
        type: "process",
        updpro: "WCS_RR_SYNC_RCV ",
        para: [this.riMaster.TLG_RO_IN_REQ_M_PK],
      };
      const result = await this._dsoCall(dso, "process", false);
      if (result != undefined) {
        //this.isRefresh = 1;
        //this.onControlRI();
      }
    },

    async onPrintPallet() {
      const dso = {
        type: "process",
        updpro: "CW_PRO_CS30031_POP01_2",
        para: [this.riMaster.TLG_RO_IN_REQ_M_PK],
      };
      const result = await this._dsoCall(dso, "process", false);
      if (result != undefined) {
        this.showNotification("success", "Information", this.$t("success"));
      }
    },

		async onPrintPalletD(){
			let lstPK = "";
			let selectedData = this.$refs.grdRIMapping.getSelectRowsData();
          if (selectedData.length > 0 )
          {          
             lstPK = selectedData.map(q => {
                return q["TLG_RO_IN_REQ_DD_PK"];
              }).join(','); 
							this.listDetailPK =  lstPK;            
							this.$refs.confirmDialogPrintDetail.dialogIsShow = true; 
          }
          else
          {
            this.$refs.alertDialog.showAlert("warning", "warning", this.$t("please_select_label_detail_first"));
            return;
          }		
    },

		async onPrintPalletDetail() {
			
      const dso = {
        type: "process",
        updpro: "CW_PRO_CS30031_POP01_3",
        para: [this.riMaster.TLG_RO_IN_REQ_M_PK, this.listDetailPK],
      };
      const result = await this._dsoCall(dso, "process", false);
      if (result != undefined) {
        this.showNotification("success", "Information", this.$t("success"));
      }
    },

    printRI(obj) {
      if (obj == 1) {
        let selectRows3 = this.$refs.grdRI.getSelectRowsData().length;
        if (selectRows3 == 0) {
          this.showNotification( "danger", this.$t("pls_choose_one_detail_first"), "" );
          return;
        }
        this.onReport(
          this.$refs.grdRI.getSelectRowsData()[0].PK,
          this.$refs.grdRI.getSelectRowsData()[0].TCO_COMPANY_PK
        );
      } else if (obj == 2) {
        if (!this._hasValue(this.riMaster.TLG_RO_IN_REQ_M_PK)) {
          return;
        }
        this.onReport(
          this.riMaster.TLG_RO_IN_REQ_M_PK,
          this.riMaster.TCO_COMPANY_PK
        );
      }

      // console.log(this.$refs.masterLayout);
      // console.log(this);
    },

    makeRR() {
      if (!this._hasValue(this.riMaster.TLG_RO_IN_REQ_M_PK)) {
        return;
      }
      this.$refs.confirmDialog5.dialogIsShow = true;
    },

    async onMakeRR() {
      const dso = {
        type: "process",
        updpro: "CW_PRO_CS30031_RR_01",
        para: [this.riMaster.TLG_RO_IN_REQ_M_PK, this.riMaster.RR_DATE]
      };
      const result = await this._dsoCall(dso, "process", false);
      if (result) {
        var color_msg = result[0].STATUSCODE == 'Y' ? "warning" : "success";
        this.showNotification(color_msg, this.$t(result[0].ERROR_ID) + ": " + result[0].ERROR_NAME, "", 5000);
      }
      this.onControlRI();
      //this.onUpdMaster("select");
    },

    onViewRR() {
      if (!this._hasValue(this.riMaster.TLG_RO_IN_REQ_M_PK)) {
        return;
      }
      this.$refs.refViewRRDialog.P_MASTER_PK = this.riMaster.TLG_RO_IN_REQ_M_PK;
      this.$refs.refViewRRDialog.isApprove = (this.riMaster.SLIP_STATUS_CODE == 3);
      this.$refs.refViewRRDialog.dialogIsShow = true;
    },

    async onReport(PK, TCO_COMPANY_PK) {
      let p_param = [PK];
      let report_no = "01";
      let report_path = "";
      let report_name = "";
      let excel = [];
      let report_name_ext = "pdf";

      switch (report_no) {
        case "01": {
          report_path = "report/CS/30/rpt_CS30031_01.xlsx";
          report_name = "rpt_CS30031_01." + report_name_ext;

          excel = [
            //sheet1
            {
              sheet: 1,
              insertRange: [{ range: "A1:AI3", proc: "CW_RPT_BUSPLACE_INFO", params: [this.riMaster.TCO_BUSPLACE_PK], imageColumns: ["COM_PIC"] }, //header
                { range: "A4:AI22", proc: "CW_RPT_CS30031_01_1", params: [...p_param], }, //master
              ],
              insertRows: [{ startRow: 15, proc: "CW_RPT_CS30031_01_2", params: [...p_param], stringColumns: ["ITEM_CODE", "ITEM_NAME"], }, ],
            },
          ];

          break;
        }

        default:
          report_path = "";
          break;
      }

      if (!report_path) {
        this.showNotification( "danger", this.$t("please_select_report"), "", 4000 );
        return;
      }

      const res = await this.$axios.$get("/dso/makereport", {
        responseType: "blob",
        params: {
          template: report_path,
          excel: JSON.stringify(excel),
          convert: report_name_ext
        },
      });
      if (res) {
        this._ExcelSaveAs(res, report_name);
      } else {
        this.showNotification( "danger", this.$t("fail_to_export_report"), "", 4000 );
      }
    },

    detailrCellDblClickData(data) {
      this.riDetailData = data;
    },

    addNewMapping() {
        if (!this._hasValue(this.riMaster.TLG_RO_IN_REQ_M_PK))
        {
          this.$refs.alertDialog.showAlert( "warning", "warning", this.$t("please_save_master_first") );
          return;
        }
        this.$refs.grdRIMapping.addRowStruct({
        SEQ: this.$refs.grdRIMapping.getDataSource().length + 1,
        RI_NO: this.riMaster.RI_NO,
        STRG_NAME: "",
        LOCATION_ID: "",
        PALLET_NO: "",
        CATEROGY: this.riDetailData.CATEROGY,
        ITEM_CODE: this.riDetailData.ITEM_CODE,
        ITEM_NAME: this.riDetailData.ITEM_NAME,
        UOM: this.riDetailData.UOM,
        W_COUNT: this.riDetailData.W_COUNT,
        P_COUNT: 1,
        QTY: this.riDetailData.W_COUNT,
        LOT_NO: this.riDetailData.LOT_NO,
        EXPIRE_DATE: this.riDetailData.EXPIRE_DATE,
        MANUFACT_DATE: this.riDetailData.MANUFACT_DATE,
        P_SIZE: this.riDetailData.P_SIZE,
        DESCRIPTION: this.riDetailData.DESCRIPTION,
        TLG_RO_IN_REQ_M_PK: this.riDetailData.TLG_RO_IN_REQ_M_PK,
        TLG_RO_IN_REQ_D_PK: this.riDetailData.TLG_RO_IN_REQ_D_PK,
        TLG_RO_IN_REQ_DD_PK: this._uniqueID(),
        TLG_IT_ITEM_PK: this.riDetailData.TLG_IT_ITEM_PK,
        TLG_WMS_LOCATION_PK: "",
        TLG_IN_STORAGE_PK: "",
        STORAGE_TYPE: this.riMaster.STORAGE_TYPE,
        TCO_BUSPARTNER_PK: this.riMaster.TCO_BUSPARTNER_PK,
      });
    },

    addNewMappingAll() {
      if (!this._hasValue(this.riMaster.TLG_RO_IN_REQ_M_PK))
        {
          this.$refs.alertDialog.showAlert( "warning", "warning", this.$t("please_save_master_first") );
          return;
        }

      var balZ = this.riDetailData.BALANCE;

      let insert_row = 0;
      this.$refs.grdRIMapping.getDataSource().forEach((entry) => {
        if (entry._rowstatus == "i") {
          insert_row = insert_row + 1;
        }
      });

      var bal = balZ - insert_row;

      for (var i = 0; i < bal; i++) {
        this.addNewMapping();
      }
    },

    onExpireDate() {
      this.$refs.grdRIMapping.setCellSelected(
        "EXPIRE_DATE",
        this.setExpireDate
      );
    },
    onManufactDate() {
      this.$refs.grdRIMapping.setCellSelected(
        "MANUFACT_DATE",
        this.setManufactDate
      );
    },
    saveMapping() {
      this.$refs.confirmDialogSaveDetail.dialogIsShow = true;       
    },
    onSaveDetail() {
      this.reloadRI = true;
      this.$refs.grdRIMapping.saveData();
    },

    saveItemService() {
      this.$refs.confirmDialog6.dialogIsShow = true;
    },
    onUpdateItemService() {
      //this.reloadRI = true;
      this.$refs.grdRIMapping.saveData();
    },

    setDataSourcedMapping() {
      this.isSearchAll = '0';
      if (this.reloadRI == true) {
        this.reloadRI = false;
        this.reloadRIMapping = false;
        this.$refs.grdRID.loadData();
      }
    },
    delMapping() {
      this.$refs.grdRIMapping.deleteRows();
      // this.$refs.confirmDialog4 .dialogIsShow = true;
    },
    onDeleteMapping() {
      //onDeleteMapping
    },

    openLocation(val) {
      this.locatoinStorageType = this.riMaster.STORAGE_TYPE;

      //console.log(val);
      this.locationPartnerPK = this.riMaster.TCO_BUSPARTNER_PK;
      this.locationITemPK = val.data.TLG_IT_ITEM_PK;

      //TLG_IT_ITEM_PK
      //TCO_BUSPARTNER_PK

      this.$refs.location.show();
      this.$nextTick(() => {
        this.$refs.grdLocation.Clear();
      });
    },
    locationClose(val) {
      if (val) {
        this.locationCellDblClickData2();
      }

      this.$refs.grdLocation.Clear();
    },
    locationCellDblClickData2() {
      if (this.$refs.grdLocation.getSelectRowsData().length > 0) {
        let row = this.$refs.grdLocation.getSelectRowsData()[0];
        this.$refs.grdRIMapping.setCellValue("STRG_NAME", row.STRG_NAME, this.cellDblClickGrdDetail.data.TLG_RO_IN_REQ_DD_PK, "TLG_RO_IN_REQ_DD_PK");
        this.$refs.grdRIMapping.setCellValue("TLG_WMS_LOCATION_PK", row.LOCATION_PK, this.cellDblClickGrdDetail.data.TLG_RO_IN_REQ_DD_PK, "TLG_RO_IN_REQ_DD_PK");
        this.$refs.grdRIMapping.setCellValue("LOCATION_ID", row.LOCATION_ID, this.cellDblClickGrdDetail.data.TLG_RO_IN_REQ_DD_PK, "TLG_RO_IN_REQ_DD_PK");
        this.$refs.grdRIMapping.setCellValue("LOCATION_ID_MOD", row.LOCATION_ID, this.cellDblClickGrdDetail.data.TLG_RO_IN_REQ_DD_PK, "TLG_RO_IN_REQ_DD_PK");
        this.$refs.grdRIMapping.setCellValue("TLG_IN_STORAGE_PK", row.TLG_IN_STORAGE_PK, this.cellDblClickGrdDetail.data.TLG_RO_IN_REQ_DD_PK, "TLG_RO_IN_REQ_DD_PK");
        this.$refs.location.hide();
      }
    },
    locationCellDblClickData() {
      if (this.$refs.grdLocation.getSelectRowsData().length > 0) {
        let row = this.$refs.grdLocation.getSelectRowsData()[0];
        this.$refs.grdRIMapping.setCellSelected("STRG_NAME", row.STRG_NAME);
        this.$refs.grdRIMapping.setCellSelected("TLG_WMS_LOCATION_PK", row.LOCATION_PK);
        this.$refs.grdRIMapping.setCellSelected("LOCATION_ID", row.LOCATION_ID);
        this.$refs.grdRIMapping.setCellSelected("TLG_IN_STORAGE_PK", row.TLG_IN_STORAGE_PK);
        this.$refs.location.hide();
      }
    },

    riClose(val) {
      let currDate = this._CurrentDate('');
      this.riMaster._rowstatus = "";
      this.riMaster.TLG_RO_IN_REQ_M_PK = "";
      // this.riMaster.TCO_COMPANY_PK = "";
      // this.riMaster.TCO_BUSPLACE_PK = "";
      this.riMaster.RI_NO = "***New R/O***";
      this.riMaster.RI_DATE = currDate;
      this.riMaster.RO_NO = "";
      this.riMaster.BL_NO = "";
      this.riMaster.RO_DATE = null;
      this.riMaster.INCOME_PLAN_DATE = null;
      this.riMaster.PARTNER_TYPE = "";
      this.riMaster.ORIGIN = "";
      this.riMaster.PARTNER_NAME = "";
      this.riMaster.TRUCK_NO = "";
      this.riMaster.CARTON_QTY = "";
      this.riMaster.ADDRESS = "";
      this.riMaster.CONSIG_PIC_NAME = "";
      this.riMaster.STORAGE_TYPE = "MAN";
      this.riMaster.DESCRIPTION = "";
      this.riMaster.CONTACT_NO = "";
      this.riMaster.INCOME_STATUS = "";
      this.riMaster.SLIP_STATUS_CODE = "1";
      this.riMaster.SLIP_STATUS = "";
      this.riMaster.TLG_RO_M_PK = "";
      this.riMaster.LIST_RR_NO = "";
      this.riMaster.INSPECTOR_NAME = "";
      this.riMaster.DOCK_NO = "";
      this.riMaster.SEAL_NO = "";
      this.riMaster.R_FR_DT = currDate;
      this.riMaster.R_FR_TIME = "00:00";
      this.riMaster.R_TO_DT = currDate;
      this.riMaster.R_TO_TIME = "00:00";
      this.riMaster.TCS_ITEM_YN = "Y";
      this.riMaster.T_FR_DT = "";
      this.riMaster.T_FR_TIME = "";
      this.riMaster.T_TO_DT = "";
      this.riMaster.T_TO_TIME = "";
      try {
        this.$refs.grdRID.Clear();
        this.$refs.grdRIMapping.Clear();
        this.$refs.grdDetail04.Clear();
      } catch {

      };

    },

    ShowRONO() {
      this.$refs.roNO.show();
    },

    // RO NO POPUP
    searcRoNo() {
      this.$refs.grdRoNo.loadData();
    },
    roNOCellDblClickData(data) {
      this.roNoData = data;
      this.$refs.grdRoNoDetail.loadData();
    },
    ronoClose(val) {
      if (val) {
        if (this.$refs.grdRoNoDetail.getSelectRowsData().length > 0) {
          let allowAdd = false;

          if (this.riMaster.RO_NO != "") {
            if (this.riMaster.RO_NO.localeCompare(this.roNoData.RO_NO) == 0) {
              allowAdd = true;
            } else {
              allowAdd = false;
            }
          } else {
            allowAdd = true;
          }

          if (allowAdd == true) {
            let self = this;
            let mesg = "";
            let count = 0;
            this.$refs.grdRoNoDetail.getSelectRowsData().forEach((entry) => {
              let idx = self.$refs.grdRID
                .getDataSource()
                .findIndex((d) => d["TLG_RO_D_PK"] == entry.TLG_RO_D_PK);

              if (idx >= 0) {
                count = count + 1;
                mesg = mesg + " - " + entry.ITEM_NAME;
              } else {
                self.$refs.grdRID.addRowStruct({
                  TLG_RO_IN_REQ_D_PK: "",
                  SEQ: self.$refs.grdRID.getDataSource().length + 1,

                  CATEROGY: entry.GRP_NM,
                  ITEM_CODE: entry.ITEM_CODE,
                  ITEM_NAME: entry.ITEM_NAME,
                  UOM: entry.UOM,
                  W_COUNT: entry.W_COUNT,
                  P_COUNT: entry.P_COUNT,
                  QTY: entry.QTY,
                  BALANCE: entry.BALANCE,
                  LOT_NO: entry.LOT_NO,
                  EXPIRE_DATE: entry.EXPIRE_DATE,
                  MANUFACT_DATE: entry.MANUFACT_DATE,
                  P_SIZE: entry.P_SIZE,
                  DESCRIPTION: entry.DESCRIPTION,
                  TLG_RO_D_PK: entry.TLG_RO_D_PK,
                  TLG_RO_IN_REQ_M_PK: "",
                  TLG_RO_IN_REQ_D_PK: "",
                  TLG_IT_ITEM_PK: entry.TLG_IT_ITEM_PK,
                });
              }
            });

            this.riMaster.TCO_COMPANY_PK = this.roNoData.TCO_COMPANY_PK;
            this.riMaster.TCO_BUSPLACE_PK = this.roNoData.TCO_BUSPLACE_PK;
            // this.riMaster.RI_NO   = ''
            this.riMaster.RO_NO = this.roNoData.RO_NO;
            this.riMaster.BL_NO = this.roNoData.BL_NO;
            this.riMaster.RO_DATE = this.roNoData.RO_DATE;
            this.riMaster.INCOME_PLAN_DATE = this.roNoData.INCOME_PLAN_DATE;
            this.riMaster.PARTNER_TYPE = this.roNoData.PARTNER_TYPE;
            this.riMaster.ORIGIN = this.roNoData.ORIGIN;
            this.riMaster.PARTNER_NAME = this.roNoData.PARTNER_NAME;
            this.riMaster.TRUCK_NO = this.roNoData.TRUCK_NO;
            this.riMaster.CARTON_QTY = this.roNoData.CARTON_QTY;
            this.riMaster.ADDRESS = this.roNoData.ADDRESS;
            this.riMaster.CONSIG_PIC_NAME = this.roNoData.CONSIG_PIC_NAME;

            //this.riMaster.STATUS            = ''
            this.riMaster.DESCRIPTION = this.roNoData.DESCRIPTION;
            this.riMaster.CONTACT_NO = this.roNoData.CONTACT_NO;
            //this.riMaster.STORAGE_TYPE      = this.roNoData.STORAGE_TYPE
            this.riMaster.INCOME_STATUS = this.roNoData.INCOME_STATUS;
            this.riMaster.TLG_RO_M_PK = this.roNoData.TLG_RO_M_PK;

            this.$refs.grdRoNoDetail.Clear();

            if (count > 0) {
              this.$refs.alertDialog.showAlert( "warning", "warning", this.$t("can_not_add_item") + " : (" + count + ") " + mesg );
            }
          } else {
            this.$refs.alertDialog.showAlert( "warning", "warning", this.$t(this.riMaster.RO_NO + " <> " + this.roNoData.RO_NO) );
          }
        }
      }
    },

    onClickButton(obj) {
      switch (obj) {
        case "btnPopupTruckInOut4":
          //this.$refs.refTruckInOutEntry.dialogIsShow = true;
          this.$refs.refTruckInOutInquiry.fIO_TYPE = 'RO';
          this.$refs.refTruckInOutInquiry.isRefresh = 0;
          this.$refs.refTruckInOutInquiry.P_MAPPING_PK = this.riMaster.TLG_RO_IN_REQ_M_PK;
          this.isTruckIODialogIsShow = true;
          break;
        case "btnLoadDetail4":
          this.onLoadDetail4();
          break;
        case "btnAddNewDetail4":
          this.onAddNewDetail4();
          break;
        case "btnSaveDetail4":
          this.objClick = "btnSaveDetail4";
          this.$refs.confirmDialogAll.showConfirm(this.$t("do_you_want_save"));
          break;
        case "btnDeleteDetail4":
          this.objClick = "btnDeleteDetail4";
          this.$refs.confirmDialogAll.showConfirm(this.$t("do_you_want_delete"), "warning");
          break;
        case "btnUnDeleteDetail4":
          this.$refs.grdDetail04.unDeleteRows();
          break;

        case "btnAddNewMapEmp":
          this.objClick = 'EMP_NAME';
          this.$refs.refEmployeeDialog.dialogIsShow = true;
          this.$refs.refEmployeeDialog.multiSelectMode = true;
          break;
        case "btnSaveMapEmp":
          this.objClick = "btnSaveMapEmp";
          this.$refs.confirmDialogAll.showConfirm(this.$t("do_you_want_save"));
          break;
        case "btnDeleteMapEmp":
          this.objClick = "btnDeleteMapEmp";
          this.$refs.confirmDialogAll.showConfirm(this.$t("do_you_want_delete"), "warning");
          break;
        case "btnUnDeleteMapEmp":
          this.$refs.grdEmpMap1.unDeleteRows();
          break;

        case "btnAgreeCF":
          switch (this.objClick) {
            case "btnSaveDetail4":
              this.$refs.grdDetail04.saveData();
              break;
            case "btnDeleteDetail4":
              this.$refs.grdDetail04.deleteRows();
              break;

            case "btnSaveMapEmp":
              this.$refs.grdEmpMap1.saveData();
              break;
            case "btnDeleteMapEmp":
              this.$refs.grdEmpMap1.deleteRows();
              break;

          }

          break;
      }
    },
    onAddNewDetail4() {
      this.$refs.refFreeItemDialog.dataGrid1 = [];
      this.$refs.refFreeItemDialog.dataGrid2 = [];
      this.$refs.refFreeItemDialog.P_TCO_COMPANY_PK = this.riMaster.TCO_COMPANY_PK;
      this.$refs.refFreeItemDialog.P_TCO_BUSPLACE_PK = this.riMaster.TCO_BUSPLACE_PK;
      this.$refs.refFreeItemDialog.P_TCO_BUSPARTNER_PK = this.riMaster.TCO_BUSPARTNER_PK;
      this.$refs.refFreeItemDialog.P_PRICE_DATE = this.riMaster.RI_DATE;
      this.$refs.refFreeItemDialog.dialogIsShow = true;

    },
    callBackFreeItem(objData) {
      if (objData) {
        objData.forEach((item) => {
          let insertRow = {};
          insertRow.PK = this._uniqueID();
          insertRow.SEQ = this.$refs.grdDetail04.getDataSource().length + 1;
          insertRow.CATEROGY = item.GRP_NM;
          insertRow.TLG_IT_ITEM_PK = item.TLG_IT_ITEM_PK;
          insertRow.ITEM_CODE = item.ITEM_CODE;
          insertRow.ITEM_NAME = item.ITEM_NAME;
          insertRow.UOM = item.UOM;
          insertRow.QTY = 0;
          insertRow.UNIT_PRICE = item.UNIT_PRICE;
          insertRow.AMOUNT = 0;
          insertRow.DESCRIPTION = "";
          insertRow.TLG_RO_IN_REQ_M_PK = this.riMaster.TLG_RO_IN_REQ_M_PK;
          this.$refs.grdDetail04.addRowStruct(insertRow);
        });
      }
    },

    async onLoadDetail4() {
      this.isProcessing = true;
      const dso = {
        type: "list",
        selpro: "CW_SEL_CS30031_POP01_LOAD_TRUCK",
        para: [this.riMaster.TLG_RO_IN_REQ_M_PK, 'RO'],
      };
      let result = await this._dsoCall(dso, "select", false);
      if (result) {
        result.forEach((item) => {
          let insertRow = {};
          insertRow.PK = this._uniqueID();
          insertRow.SEQ = this.$refs.grdDetail04.getDataSource().length + 1;
          insertRow.CATEROGY = "";
          insertRow.TLG_IT_ITEM_PK = item.TLG_IT_ITEM_PK;
          insertRow.ITEM_CODE = item.ITEM_CODE;
          insertRow.ITEM_NAME = item.ITEM_NAME;
          insertRow.UOM = item.UOM;

          insertRow.S_FR_DT = item.S_FR_DT;
          insertRow.S_FR_TIME = item.S_FR_TIME;
          insertRow.S_TO_DT = item.S_TO_DT;
          insertRow.S_TO_TIME = item.S_TO_TIME;

          insertRow.QTY = item.QTY;
          insertRow.UNIT_PRICE = 0;
          insertRow.AMOUNT = 0;
          insertRow.DESCRIPTION = "";
          insertRow.TLG_RO_IN_REQ_M_PK = this.riMaster.TLG_RO_IN_REQ_M_PK;
          insertRow.TLG_TRUCK_IO_E_PK = item.TLG_TRUCK_IO_E_PK;
          insertRow.TRUCK_IN_OUT_NO = item.TRUCK_IN_OUT_NO;
          insertRow.TLG_TRUCK_IO_M_PK = item.TLG_TRUCK_IO_M_PK;
          this.$refs.grdDetail04.addRowStruct(insertRow);
        });
      } else {
        //this.$refs.alertDialog.showAlert("warning","warning",this.$t("no_data_of_truck_in_out"));
      }

      // get truck i/o time
      let P_TLG_TRUCK_IO_M_PK = "";
      this.$refs.grdDetail04.getDataSource().forEach((entry) => {
        if (this._hasValue(entry.TLG_TRUCK_IO_M_PK)) {
          P_TLG_TRUCK_IO_M_PK = entry.TLG_TRUCK_IO_M_PK;
        }
      });

      if (this._hasValue(P_TLG_TRUCK_IO_M_PK)) {
        const dso2 = {
          type: "list",
          selpro: "CW_SEL_CS30031_POP01_GET_TRUCK_TIME",
          para: [P_TLG_TRUCK_IO_M_PK],
        };
        let result2 = await this._dsoCall(dso2, "select", false);
        if (result2) {
          this.riMaster.T_FR_DT = result2[0].DATE_IN;
          this.riMaster.T_FR_TIME = result2[0].TIME_IN;
          this.riMaster.T_TO_DT = result2[0].DATE_OUT;
          this.riMaster.T_TO_TIME = result2[0].TIME_OUT;
        }
      }
    },

    async CW_SEL_TCS_ITEM_LIST(_param) {
      const dso = {
        type: "list",
        selpro: "CW_SEL_TCS_ITEM_LIST",
        para: _param,
      };
      this.lstTCSITEM = await this._dsoCall(dso, "select", false);
    },

  },
};
</script>
