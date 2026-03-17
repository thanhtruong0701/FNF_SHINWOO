<template>
<v-container fluid class="px-0 pt-0" v-resize="onResize">
	<BaseDialog id="Receiving Order" v-model="dialogIsShow" :zindex="100" >
    <v-card light :width="width1">

  <!-- <v-dialog id="Receiving Order" max-width="1910" v-model="dialogIsShow"> -->
    <!-- <v-card> -->

      <v-card-title class="headline primary-gradient white--text py-2">{{ $t('receiving_order_entry') }}
        <v-spacer></v-spacer>
        <v-icon dark @click="dialogIsShow = false">mdi-close-thick</v-icon>
      </v-card-title>
      <v-card-text class="pa-0">
        <v-container>
          <v-row no-gutters>
            <v-col md="12" class="pa-1">
              <v-row no-gutters>
                <v-col md="12">
                  <v-card class="pa-2 pt-0" v-show="true">
                    <v-row align="center" justify="space-between" no-gutters>
                      <v-col md="12">
                        <v-row class="pt-1" align="center" justify="space-between">
													<v-col md="2" class="pt-0" align="right" justify="space-between">                           
                          </v-col>
                          
                          <v-col md="10" class="pt-0" align="right" justify="space-between">
                            <v-row justify="end" class="mr-1">  
															<BaseSelect :label="$t('version')" :clearable="false" v-model="sel_version" :lstData="cbo_version" item-text="NAME" item-value="CODE" />
                              <BaseButton icon_type="add_new" :btn_text="$t('revision')" :disabled="modelMaster.STATUS != '3'" @onclick="onClickButton('btnRevision')" />                           
                              <BaseButton icon_type="add_new" :btn_text="$t('btn_add')" :disabled="isProcessing" @onclick="onClickButton('btnAddNewMaster')" />
                              <BaseButton icon_type="save" :btn_text="$t('save')" :disabled="modelMaster.STATUS == '3'" @onclick="onClickButton('btnSaveMaster')" />
                              <BaseButton icon_type="approve" :btn_text="$t('confirm')" :disabled="modelMaster.STATUS == '3' || !_hasValue(modelMaster.PK)" @onclick="onClickButton('btnSubmit')" />
                              <BaseButton icon_type="cancel" :btn_text="$t('cancel')" :disabled="modelMaster.STATUS != '3'" @onclick="onClickButton('btnCancel')" />
                              <BaseButton icon_type="delete" :btn_text="$t('delete')" :disabled="modelMaster.STATUS == '3'" @onclick="onClickButton('btnDeleteMaster')" />
                              <!-- <BaseButton icon_type="print" :btn_text="$t('print')" :disabled="modelMaster.INCOME_STATUS != 'COMPLETE'" @onclick="onClickButton('btnPrint')" /> -->
                              <BaseButton icon_type="print" :btn_text="$t('print')" @onclick="onClickButton('btnPrint')" />
                              <BaseButton icon_type="attach" :btn_text="$t('attach_files')" :disabled="!_hasValue(modelMaster.PK)" @onclick="onClickButton('btnAttach')" />
                              <BaseButton icon_type="process" :btn_text="$t('make_ri')" :disabled="!(modelMaster.STATUS == '3' && modelMaster.WMS_YN == 'Y' && !_hasValue(modelMaster.LIST_RI_NO))" @onclick="onClickButton('btnMakeRI')" />
                              <BaseButton icon_type="view" :btn_text="$t('view_ri')" :disabled="!(_hasValue(modelMaster.LIST_RI_NO) && modelMaster.WMS_YN == 'Y')" @onclick="onClickButton('btnViewRI')" />
															<BaseButton icon_type="process" :btn_text="$t('make_ri_no_detail')" :disabled="!(modelMaster.STATUS == '3' && modelMaster.WMS_YN == 'Y' && !_hasValue(modelMaster.LIST_RI_NO))" @onclick="onClickButton('btnMakeRI2')" />
                            </v-row>
                          </v-col>

                        </v-row>
                        <v-row class="pt-1" align="center" justify="space-between">
                          <v-col md="2" class="pt-0">
                            <v-select v-model="modelMaster.TCO_COMPANY_PK" :label="$t('company')" :items="dataList.lstCompany1" item-value="PK" item-text="TEXT" @change="onChangeField('lstCompany1')" dense hide-details />
                          </v-col>
                          <v-col md="2" class="pt-0">
                            <v-select v-model="modelMaster.TCO_BUSPLACE_PK" :label="$t('biz_center')" :items="dataList.lstBizCenter1" item-value="PK" item-text="TEXT" dense hide-details />
                          </v-col>
                          <v-col md="1" class="pt-0" align="center">
                            <b style="color:red; ">{{ this.modelMaster.SLIP_STATUS }} </b>
                          </v-col>
                          <v-col md="1" class="pt-0" align="right" justify="space-between">
                            <BaseSelect :label="$t('storage_type')" v-model="modelMaster.STORAGE_TYPE" :lstData="dataList.lstStorageType" item-text="NAME" item-value="CODE" />
                          </v-col>
                          <v-col md="4" class="pt-0" align="right" justify="space-between">
                            <BaseInput v-model="modelMaster.LIST_LOCATION_RI" :label="$t('list_ri_location')">
                              <template v-slot:append>
                                <BaseButton icon_type="find" onlyIcon @onclick="onClickLabel('RI_LOCATION')" />
                              </template>
                            </BaseInput>
                          </v-col>

                          <v-col md="2" class="pt-0">
                            <v-text-field dense hide-details readonly :label="$t('list_ri_no')" v-model="modelMaster.LIST_RI_NO"></v-text-field>
                          </v-col>
                        </v-row>
                        <v-row class="pt-0" align="center" justify="space-between">
                          <v-col md="2" class="pt-0">
                            <date-picker :inputValue="modelMaster.RO_DATE" :label="$t('ro_date')" @returnValue="modelMaster.RO_DATE = $event" placeholder=" "></date-picker>
                          </v-col>
                          <v-col md="2" class="pt-0">
                            <date-picker :inputValue="modelMaster.INCOME_PLAN_DATE" :label="$t('incoming_plan_date')" @returnValue="modelMaster.INCOME_PLAN_DATE = $event" placeholder=" "></date-picker>
                          </v-col>
                          <v-col md="2" class="pt-0">
                            <v-text-field v-model="modelMaster.RO_NO" :label="$t('ro_no')" dense hide-details />
                          </v-col>
                          <v-col md="2" class="pt-0">
                            <v-text-field v-model="modelMaster.BL_NO" :label="$t('bl_no')" dense hide-details />
                          </v-col>
                          <v-col md="2" class="pt-0">
                            <v-select :label="$t('origin')" v-model="modelMaster.ORIGIN" item-value="CODE" item-text="NAME" :items="dataList.lstOrigin01" dense hide-details />
                          </v-col>
                          <v-col md="2" class="pt-0">
                            <number-control :outlined="false" :disabled="false" :inputValue="modelMaster.CARTON_QTY" @returnValue="modelMaster.CARTON_QTY = $event" :label="$t('carton_qty')" :precision="0"></number-control>
                          </v-col>
                        </v-row>
                        <v-row class="pt-0" align="center" justify="space-between">
                          <v-col md="4" class="pt-0">
                            <v-text-field :label="$t('consignor')" v-model="modelMaster.PARTNER_NAME" @dblclick="onClickLabel('CUSTOMER01')" readonly dense hide-details>
                              <template v-slot:append>
                                <v-tooltip bottom>
                                  <template v-slot:activator="{ on }">
                                    <v-icon v-on="on" :color="currentTheme" :disabled="itemsCount > 0" @click="onClickLabel('CUSTOMER01')">mdi-window-restore</v-icon>
                                  </template>
                                  <span>{{ $t("get_data") }}</span>
                                </v-tooltip>
                                <v-tooltip bottom>
                                  <template v-slot:activator="{ on }">
                                    <v-icon v-on="on" :color="currentTheme" :disabled="itemsCount > 0" @click="onClearData('CUSTOMER01')">mdi-eraser</v-icon>
                                  </template>
                                  <span>{{ $t("clear_data") }}</span>
                                </v-tooltip>
                              </template>
                            </v-text-field>
                          </v-col>
                          <v-col md="2" class="pt-0">
                            <v-select :label="$t('partner_type')" v-model="modelMaster.PARTNER_TYPE" item-value="CODE" item-text="NAME" :items="dataList.lstPartnerType01" readonly dense hide-details />
                          </v-col>
                          <v-col md="2" class="pt-0">
                            <v-text-field v-model="modelMaster.TRUCK_NO" :label="$t('truck_container_no')" dense hide-details />
                          </v-col>
                          <v-col md="2" class="pt-0">
                            <v-text-field :label="$t('consigor_pic')" v-model="modelMaster.CONSIG_PIC_NAME" @dblclick="onClickLabel('COSIGNOR_PIC')" readonly dense hide-details>
                              <template v-slot:append>
                                <v-tooltip bottom>
                                  <template v-slot:activator="{ on }">
                                    <v-icon v-on="on" :color="currentTheme" @click="onClickLabel('COSIGNOR_PIC')">mdi-window-restore</v-icon>
                                  </template>
                                  <span>{{ $t("get_data") }}</span>
                                </v-tooltip>
                                <v-tooltip bottom>
                                  <template v-slot:activator="{ on }">
                                    <v-icon v-on="on" :color="currentTheme" @click="onClearData('COSIGNOR_PIC')">mdi-eraser</v-icon>
                                  </template>
                                  <span>{{ $t("clear_data") }}</span>
                                </v-tooltip>
                              </template>
                            </v-text-field>
                          </v-col>
                          <v-col md="2" class="pt-0">
                            <v-text-field v-model="modelMaster.CONTACT_NO" :label="$t('contact_no')" dense hide-details />
                          </v-col>

                        </v-row>
                        <v-row class="pt-0" align="center" justify="space-between">
                          <v-col md="6" class="pt-0">
                            <v-text-field v-model="modelMaster.ADDRESS" :label="$t('address')" clearable dense hide-details />
                          </v-col>
                          <v-col md="2" class="pt-0">
                            <v-text-field v-model="modelMaster.ORD_SLIP_NO" :label="$t('ord_slip_no')" clearable dense hide-details disabled readonly />
                          </v-col>
                          <v-col md="2" class="pt-0">
                            <v-select :label="$t('incoming_type')" v-model="modelMaster.INCOME_TYPE" item-value="CODE" item-text="NAME" :items="dataList.lstIncomeType01" readonly dense hide-details />
                          </v-col>
                          <v-col md="2" class="pt-0">
                            <v-select :label="$t('incoming_status')" v-model="modelMaster.INCOME_STATUS" item-value="CODE" item-text="NAME" :items="dataList.lstIncomeStatus01" readonly dense hide-details />
                          </v-col>
                        </v-row>
                        <v-row class="pt-0" align="center" justify="space-between">
                          <v-col md="5" class="pt-0">
                            <v-text-field v-model="modelMaster.DESCRIPTION" :label="$t('remark')" clearable dense hide-details />
                          </v-col>
                          <v-col md="2" class="pt-0">
                            <v-text-field v-model="modelMaster.VEN_CD" :label="$t('ven_cd')" clearable dense hide-details disabled readonly />
                          </v-col>

                          <v-col md="1" class="pt-0">
                            <v-text-field v-model="modelMaster.TEMP" :label="$t('temp')" clearable dense hide-details />
                          </v-col>

                          <v-col md="1" class="pt-0">
                            <v-select :label="$t('ro_in_type')" v-model="modelMaster.RO_IN_TYPE" item-value="CODE" item-text="NAME" :items="dataList.lstRoInType" dense hide-details />
                          </v-col>
                          <v-col md="1" class="pt-0">
                            <v-select :label="$t('ro_type')" v-model="modelMaster.RO_TYPE" item-value="CODE" item-text="NAME" :items="dataList.lstROTYPE" dense hide-details />
                          </v-col>
                          <v-col md="2" class="pt-0">
                            <v-text-field v-model="modelMaster.MADE_BY" :label="$t('made_by')" readonly dense hide-details />
                          </v-col>
                        </v-row>
                      </v-col>
                    </v-row>
                    <v-row class="px-3 py-0" align="center" justify="space-between">
                      <v-tabs dark :background-color="currentTheme" class="mb-2" height="35" show-arrows v-model="selectedIndex">
                        <v-tab>{{ $t("ro detail") }} </v-tab>
                        <v-tab>{{ $t("service") }} </v-tab>
                      </v-tabs>
                    </v-row>
                    <v-row v-show="selectedIndex == 0" class="pt-0" align="center" justify="space-between">
                      <v-col md="1" class="pt-0" align="right" justify="space-between">
                        <v-row justify="begin" class="mr-1">
                          <BaseButton icon_type="process" :btn_text="$t('update_seq')" :disabled="isProcessing" @onclick="onClickButton('btnUpdateSeq')" />

                        </v-row>
                      </v-col>
                      <v-col md="3" class="pt-0" align="right" justify="space-between">
                        <v-row justify="begin" class="mr-1">
                          <GwImportExcelFile :label="$t('import_detail')" :impTempFile="imp_template_file" :impProc="imp_store_prod" :impStartRow="4" :impEndCol="impEndCol" :impAddParam="[modelMaster.PK, modelMaster.TLG_RO_M_HIS_PK, imp_execkey]" @onAfterImport="onAfterImport"></GwImportExcelFile>
                        </v-row>
                      </v-col>

                      <v-col md="8" class="pt-0" align="right" justify="space-between">
                        <v-row justify="end" class="mr-1">
                          <BaseButton icon_type="save" :btn_text="$t('save_rjt_reason')" :disabled="isProcessing" @onclick="onClickButton('btnSaveDetail1')" />
                          <BaseButton icon_type="copy" :btn_text="$t('copy_item')" :disabled="isProcessing" @onclick="onClickButton('btnCopyItem1')" />
                          <BaseButton icon_type="add_new" :btn_text="$t('new_item')" :disabled="isProcessing" @onclick="onClickButton('btnNewItem')" />
                          <BaseButton icon_type="add_new" :btn_text="$t('add_item')" :disabled="modelMaster.STATUS == '3'" @onclick="onClickButton('btnAddNewDetail01')" />
                          <BaseButton icon_type="delete" :btn_text="$t('delete')" :disabled="modelMaster.STATUS == '3'" @onclick="onClickButton('btnDeleteDetail01')" />
                          <BaseButton icon_type="undelete" :btn_text="$t('un_delete')" :disabled="modelMaster.STATUS == '3'" @onclick="onClickButton('btnUnDeleteDetail01')" />
                        </v-row>
                      </v-col>
                    </v-row>

                    <v-row v-show="selectedIndex == 0" class="px-0 py-0" align="center" justify="space-between">
                      <v-col md="12" class="pt-0">
												<!-- ,'RJT_QTY','RJT_REASON' -->

												<screenfull v-model="fullscreen" :teleport="false" :page-only="false">
													<div class="fullscreen-wrapper">
														<div class="d-flex justify-end">
															<BaseButton icon_type="popup" :btn_text="$t('fullscreen')"  @onclick="toggle1()" />
														</div>

														<BaseGridView column-resizing-mode="widget" ref="grdDetail01" :setting="true" :height="fullscreen ? limitHeigh2 : limitHeight" :header="headerDetail" sel_procedure="CW_SEL_CS30011_POP01_2_NOCACHE" :filter_paras="[ modelMaster.TLG_RO_M_HIS_PK, modelMaster.PK ]" upd_procedure="CW_UPD_CS30011_POP01_2" :update_paras="[ 'PK', 'TLG_RO_D_PK', 'SEQ', 'CATEROGY', 'ITEM_CODE', 'ITEM_NAME', 'UOM', 'W_COUNT', 'P_COUNT', 'QTY', 'RI_PALLET_QTY', 'P_SIZE', 'LOT_NO', 'EXPIRE_DATE', 'MANUFACT_DATE', 'MEASURE_YN', 'LABEL_ISSUE_YN', 'STICK_YN', 'SETTLE_OPTION', 'MEASURE_ITEM_NM', 'LABEL_ITEM_NM', 'STICKER_STICK_NM', 'MEASURE_ITEM_PK', 'LABEL_ITEM_PK', 'STICKER_STICK_PK', 'TLG_RO_M_PK', 'TLG_IT_ITEM_PK', 'TLG_RO_M_HIS_PK', 'TRUCK_NO_D', 'CONS_ORDER_NO', 'CONS_ITEM_STATUS', 'TLG_RO_D_IMP_1_PK','RJT_QTY','RJT_REASON','DESCRIPTION' ]" :selectionmode="'singlecell'" :autocheckbox='false' @cellDblClick="onCellDbClick" @setDataSource="onAfterLoadGrid(1)" @row-updated="onCheckUpdated" :showstatusbar="true" :showaggregates="true" @onAfterLoadData="onUpdateSeq2"/>
														
													</div>
												</screenfull>

                        <!-- <BaseGridView column-resizing-mode="widget" ref="grdDetail01" :setting="true" :height="limitHeight" :header="headerDetail" sel_procedure="CW_SEL_CS30011_POP01_2" :filter_paras="[ modelMaster.TLG_RO_M_HIS_PK, modelMaster.PK ]" upd_procedure="CW_UPD_CS30011_POP01_2" :update_paras="[ 'PK', 'TLG_RO_D_PK', 'SEQ', 'CATEROGY', 'ITEM_CODE', 'ITEM_NAME', 'UOM', 'W_COUNT', 'P_COUNT', 'QTY', 'RI_PALLET_QTY', 'P_SIZE', 'LOT_NO', 'EXPIRE_DATE', 'MANUFACT_DATE', 'MEASURE_YN', 'LABEL_ISSUE_YN', 'STICK_YN', 'SETTLE_OPTION', 'MEASURE_ITEM_NM', 'LABEL_ITEM_NM', 'STICKER_STICK_NM', 'MEASURE_ITEM_PK', 'LABEL_ITEM_PK', 'STICKER_STICK_PK', 'TLG_RO_M_PK', 'TLG_IT_ITEM_PK', 'TLG_RO_M_HIS_PK', 'TRUCK_NO_D', 'CONS_ORDER_NO', 'CONS_ITEM_STATUS', 'TLG_RO_D_IMP_1_PK','RJT_QTY','RJT_REASON','DESCRIPTION' ]" :selectionmode="'singlecell'" :autocheckbox='false' @cellDblClick="onCellDbClick" @setDataSource="onAfterLoadGrid(1)" @row-updated="onCheckUpdated" :showstatusbar="true" :showaggregates="true" @onAfterLoadData="onUpdateSeq2"/> -->

                      </v-col>
                    </v-row>

                    <v-row v-show="selectedIndex == 1" class="pt-0" align="center" justify="space-between">

                      <v-col md="12" class="pt-0" align="right" justify="space-between">
                        <v-row justify="end" class="mr-1">
                          <BaseButton icon_type="add_new" :btn_text="$t('btn_add')" :disabled="modelMaster.STATUS == '3'" @onclick="onClickButton('btnAddNewDetail02')" />
                          <BaseButton icon_type="delete" :btn_text="$t('delete')" :disabled="modelMaster.STATUS == '3'" @onclick="onClickButton('btnDeleteDetail02')" />
                          <BaseButton icon_type="undelete" :btn_text="$t('un_delete')" :disabled="modelMaster.STATUS == '3'" @onclick="onClickButton('btnUnDeleteDetail02')" />
                        </v-row>
                      </v-col>
                    </v-row>
                    <v-row v-show="selectedIndex == 1" class="px-0 py-0" align="center" justify="space-between">
                      <v-col md="12" class="pt-0">
                        <DataGridView column-resizing-mode="widget" ref="grdDetail02" sel_procedure="CW_SEL_CS30011_POP01_3" upd_procedure="CW_UPD_CS30011_POP01_3" select_mode="MultipleHideBox" :auto_load="false" :max_height="limitHeight" :filter_paras="[ modelMaster.TLG_RO_M_HIS_PK, modelMaster.PK ]" :update_paras="[ 'PK', 'TLG_RO_DS_PK', 'SEQ', 'CATEROGY', 'ITEM_CODE', 'ITEM_NAME', 'UOM', 'UNIT_PRICE', 'DESCRIPTION', 'TLG_IT_ITEM_PK', 'TLG_RO_M_PK', 'TLG_RO_M_HIS_PK' ]" :header="headerServices" />
                      </v-col>
                    </v-row>

                  </v-card>
                </v-col>
              </v-row>
            </v-col>
          </v-row>
        </v-container>
      </v-card-text>
    </v-card>

		<!-- </v-dialog> -->
	</BaseDialog>

  <confirm-dialog ref="confirmDialog" @onConfirm="onClickButton('btnAgreeCF')"></confirm-dialog>
  <alert-dialog ref="alertDialog"></alert-dialog>
  <partner-dialog ref="delitoDialog" @callBackData="callBackData" />
  <partner-item-dialog ref="refPartnerItemDialog" @callBackData="callBackPartnerItem" />
  <partner-confirm-dialog ref="refPartnerConfirmDialog" @callBackData="callBackData" />
  <free-item-dialog ref="refFreeItemDialog" @callBackData="callBackFreeItem"></free-item-dialog>
  <free-item2-dialog ref="refFreeItem2Dialog" @callBackData="callBackFreeItem2"></free-item2-dialog>

  <upload-files-dialog ref="refFilesUploadDialog" :obj="objSend1" />

  <creatnewitemdialog ref="refcreatnewitemdialog" />
  <view-r-i-dialog ref="refViewRIDialog" @callBackData="callBackDataPop06" />
  <viewlocationdialog ref="refViewLocationDialog" @callBackData="callBackData" />
	<Attachments3FolderDialog ref="refAttachments" :objSend="objSend2" master_table="TLG_RO_D" table_name="TLG_RO_D_FILE" :master_table_pk="para1" :folder="objSend2.TOTAL_ORDER_NUMBER" @close="closeAttachments" />


</v-container>
</template>

<script>
import ConfirmDialog from "@/components/dialog/ConfirmDialog";
import AlertDialog from "@/components/dialog/AlertDialog";
import PartnerDialog from '@/components/dialog/CWPartnerDialog';
import DateControlPicker from '@/components/control/DateControl';
import PartnerItemDialog from '@/pages/CS/10/CS10040_POP01';
import DatePicker from "@/components/control/DatePicker";
import DataGridView from "@/components/control/DataGridView";
import BaseButton from '@/components/control/BaseButton';
import NumberControl from '@/components/control/NumberControl.vue';
import PartnerConfirmDialog from '@/components/dialog/BusPartnerConfirmDialog';
import FreeItemDialog from '@/pages/CS/30/CS30011_POP02';
import FreeItem2Dialog from '@/pages/CS/30/CS30011_POP03';
import UploadFilesDialog from  '@/components/dialog/upload-files-dialog';
import FilesDialog from  '@/components/dialog/files-dialog';
import creatnewitemdialog from '@/pages/CS/30/CS30011_POP05';
import ViewRIDialog from '@/pages/CS/30/CS30011_POP06';
import viewlocationdialog from '@/pages/CS/30/CS30011_POP07';
import screenfull from '@/pages/CS/30/CS30011_screenfull';
import GwImportExcelFile from '@/components/control/GwImportExcelFile.vue';

export default {
  layout: "default",
  middleware: "user",

  components: {
    screenfull: screenfull,
    'number-control': NumberControl,
    "date-picker": DatePicker,
    'date-control': DateControlPicker,
    'partner-dialog': PartnerDialog,
    'partner-item-dialog': PartnerItemDialog,
    'partner-confirm-dialog': PartnerConfirmDialog,
    'creatnewitemdialog': creatnewitemdialog,
    DataGridView,
    ConfirmDialog,
    AlertDialog,
    BaseButton,
    FreeItemDialog,
		Attachments3FolderDialog: () => import("@/components/dialog/Attachments3FolderDialog"),
    FreeItem2Dialog,
		UploadFilesDialog,
    FilesDialog,
    ViewRIDialog,
    viewlocationdialog,
    GwImportExcelFile
  },
  data: () => ({
		width1:1910,
		fullscreen:false,
		typeSite:"",
		TLG_RO_D_PK1: null,
		objSend1:{
			tableName: "TLG_RO_M",
			selPro:"CW_SEL_CS30010_POP04_1",
			updPro1:"CW_UPD_CS30010_POP04_1",
			updPro2:"CW_UPD_CS30010_POP04_2"
		},
		objSend2:{
			PATH: 'rejectImg',
			TOTAL_ORDER_NUMBER: null,
			PRODUCT_CODE: null,
		},
    headerDetail: [],
    headerServices: [],
    impEndCol: 18,
    imp_template_file: 'report/CS/30/rpt_CS30011_imp_01.xlsx',
    imp_store_prod: 'CW_PRO_CS30011_POP01_IMP_1',
    imp_execkey: '',
    dialogIsShow: false,
    dataList: {
      lstCompany1: [],
      lstBizCenter1: [],
      lstPartnerType01: [],
      lstIncomeStatus01: [],
      lstIncomeType01: [],
      lstSettleOption01: [],
      lstSettleOption02: [],
      lstUOM01: [],
      lstStorageType: [],
      lstROTYPE: [],
      lstImpDetail: [],
      lstRoInType: []
    },
    selectedIndex: 0,
    isRefresh: "1",
    itemsCount: 0,

    cbo_version: [],
    sel_version: "",

    modelMaster: {
      _rowstatus: "",
      TLG_RO_M_HIS_PK: "",
      PK: "",
      TCO_COMPANY_PK: "",
      TCO_BUSPLACE_PK: "",
      RO_DATE: "",
      INCOME_PLAN_DATE: "",
      RO_NO: "",
      BL_NO: "",
      TCO_BUSPARTNER_PK: "",
      PARTNER_NAME: "",
      PARTNER_TYPE: "",
      ORIGIN: "",
      ADDRESS: "",
      TRUCK_NO: "",
      CARTON_QTY: 0,
      DESCRIPTION: "",
      CONSIG_PIC_PK: "",
      CONSIG_PIC_NAME: "",
      INCOME_STATUS: "",
      CONTACT_NO: "",
      INCOME_TYPE: "",
      SLIP_STATUS: "",
      VERSION: "",
      STATUS: "",
      WMS_YN: "N",
      LIST_RI_NO: "",
      MADE_BY: "",
      STORAGE_TYPE: "",
      LIST_LOCATION_RI: "",
      RO_TYPE: "",
      TEMP: "",
      RO_IN_TYPE: "",
      VEN_CD: "",
      ORD_SLIP_NO: ""
    },

    objClick: "",
    cellDblClickGrdDetail: {}
		
  }),
  async created() {
    this.imp_execkey = this._uniqueID();
    await this.SYS_SEL_LIST_UOM([this.user.TCO_COMPANY_PK]);
    await this.SYS_SEL_LIST_COMPANY([this.user.PK]);
    // this.LG_LST_CS30011(["ITEMGROUP", "", this.user.PK]);
    this.getListCodes();
    //this.CW_SEL_CS30011_1([this._CurrentDate()]);
		this.checkSite()
		this.width1 = this.windowWidth-100
  },

  watch: {
    dialogIsShow(val) {
      if (val) {
        this.isRefresh = 0;
        if (!this._hasValue(this.modelMaster.PK)) {
          this.onAddNew_Master();
        } else {
          //this.onUpdMaster("select");
          this.Get_VersionByRO(this.modelMaster.PK, this.modelMaster.TLG_RO_M_HIS_PK);
        }
      } else {
        this.modelMaster.PK = "";
        this.$refs.grdDetail01.Clear();
        this.$emit("callBackData", this.isRefresh);
      }
    },
    sel_version(val) {
      if (val) {
        this.modelMaster.TLG_RO_M_HIS_PK = val;
        this.onUpdMaster("select");
      }
    },
  },
  mounted() {
    this.initHeader()
  },
  computed: {
		para1(){ return this.TLG_RO_D_PK1 },
    user() {
      return this.$store.getters["auth/user"];
    },
    limitHeight() {
      return this.windowHeight - 550;
    },
    limitHeigh2() {
      return this.windowHeight-40;
    },
    cwCommonParam() {
      return {
        ...this.$store.getters["auth/cwCommonParam"]
      }
    }
  },
  methods: {
		toggle1(){
			this.fullscreen = !this.fullscreen
		},
		async checkSite(){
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
				};
				if (result[0].PARTNER_NAME.indexOf('WEBCASH GENUWIN') > -1) {
					this.typeSite = "WEBCASH"
				};
				if (result[0].PARTNER_NAME.indexOf('SAMBU') == 13) {
					this.typeSite = "SAMBU"
				};
			}
		},
    onCopy1(){
			if(this.modelMaster.SLIP_STATUS == 'APPROVED') {
				this.showNotification("warning",this.$t('slip_is_approved_do_not_copy!'),3000)
				return
			}
			let arr01 = this.$refs.grdDetail01.getSelectedRows()
			let seq = this._maxValueArray(this.$refs.grdDetail01.getDataSource(),"SEQ")
			if(arr01.length>0){
				arr01.forEach(ee1 => {
					let obj = {...ee1}
					obj.PK = this._uniqueID();
					obj.SEQ = seq + 1
					this.$refs.grdDetail01.onAdd(obj,true);
					seq++
				});
			}else{
				this.showNotification("warning",this.$t('please_choose_one_item!'),3000)
			}
		},
    closeAttachments(){
			this.$refs.grdDetail01.loadData()
		},
    initHeader(){
      this.headerDetail = [
        { dataField: 'SEQ', caption: this.$t('seq'), allowEditing: true, formatFloat: '0' },
        { dataField: 'CATEROGY', caption: this.$t('caterogy'), allowEditing: false },
        { dataField: 'ITEM_CODE', caption: this.$t('item_code'), allowEditing: false },
        { dataField: 'ITEM_NAME', caption: this.$t('item_name'), allowEditing: false },
        { dataField: 'UOM', caption: this.$t('unit'), allowEditing: false },
        { dataField: 'W_COUNT', caption: this.$t('w_count'), allowEditing: true, formatFloat: this.cwCommonParam.CW_F_NUM1 },
        { dataField: 'P_COUNT', caption: this.$t('count'), allowEditing: true, formatFloat: this.cwCommonParam.CW_F_NUM2, summaryType:'sum' },
        { dataField: 'QTY', caption: this.$t('qty'), width:120, allowEditing: false, formatFloat: this.cwCommonParam.CW_F_NUM3, summaryType:'sum'},
        { dataField: 'MANUFACT_DATE', caption: this.$t('manu_date'), allowEditing: true, dataType: 'date' },
        { dataField: 'EXPIRE_DATE', caption: this.$t('expire_date'), allowEditing: true, dataType: 'date' },
        { dataField: 'P_SIZE', caption: this.$t('size'), allowEditing: true },
        { dataField: 'DESCRIPTION', caption: this.$t('remark'), allowEditing: true },
        { dataField: 'LOT_NO', caption: this.$t('serial_no_lot_no'), allowEditing: true },
        { dataField: 'TRUCK_NO_D', caption: this.$t('truck_cont_no'), allowEditing: true, visible: false},
        { dataField: 'RI_PALLET_QTY', caption: this.$t('ri_pallet_qty'), allowEditing: true , formatFloat: '0' },
        { dataField: 'CONS_ORDER_NO', caption: this.$t('cons_order_no'), allowEditing: true },
        { dataField: 'CONS_ITEM_STATUS', caption: this.$t('cons_item_status'), allowEditing: true },
        { dataField: 'RJT_QTY', caption: this.$t('rjt_qty'), allowEditing: true,  dataType: 'number', formatFloat: 2, summaryType:'sum'},
        { dataField: 'RJT_REASON', caption: this.$t('rjt_reason'), allowEditing: true , lookup: { dataSource: this.dataList.lstSettleOption02, displayExpr: 'NAME', valueExpr: 'CODE' }},
        { dataField: 'ATTACH_FILE', caption: this.$t('attach_file'), allowEditing: false },
        { dataField: 'MEASURE_YN', caption: this.$t('measure_weight'), allowEditing: true, dataType: 'checkbox', visible: false },
        { dataField: 'LABEL_ISSUE_YN', caption: this.$t('sticker_label_issue'), allowEditing: true, dataType: 'checkbox', visible: false },
        { dataField: 'STICK_YN', caption: this.$t('sticker_stick'), allowEditing: true, dataType: 'checkbox', visible: false },
        {
          dataField: 'SETTLE_OPTION', caption: this.$t('settlement_option'), allowEditing: true,
          lookup: { dataSource: this.dataList.lstSettleOption01, displayExpr: 'NAME', valueExpr: 'CODE' }, visible: false
        },
        { dataField: 'MEASURE_ITEM_NM', caption: this.$t('measure_item_nm'), allowEditing: false, visible: false },
        { dataField: 'LABEL_ITEM_NM', caption: this.$t('label_item_nm'), allowEditing: false, visible: false },
        { dataField: 'STICKER_STICK_NM', caption: this.$t('sticker_stick_nm'), allowEditing: false, visible: false },
        { dataField: 'CLEARANCE_NO', caption: this.$t('clearance_no'), allowEditing: false, visible: false },
        { dataField: 'ALLOW_OUT_YN', caption: this.$t('allow_out_yn'), allowEditing: false, visible: false },
        { dataField: 'CLEARANCE_DT', caption: this.$t('clearance_dt'), allowEditing: false, dataType: 'date', visible: false },
        { dataField: 'TLG_RO_D_IMP_1_PK', caption: 'tlg_ro_d_imp_1_pk', allowEditing: false, visible: false },
        { dataField: 'TLG_RO_D_PK', caption: 'tlg_ro_d_pk', allowEditing: false, visible: false },
      ]
      this.headerServices = [
        { dataField: 'SEQ', caption: this.$t('seq'), allowEditing: false, formatFloat: '0' },
        { dataField: 'CATEROGY', caption: this.$t('service_group'), allowEditing: false },
        { dataField: 'ITEM_CODE', caption: this.$t('service_id'), allowEditing: false },
        { dataField: 'ITEM_NAME', caption: this.$t('service_name'), allowEditing: false },
        {
          dataField: 'UOM', caption: this.$t('unit'), allowEditing: true,
          lookup: { dataSource: this.dataList.lstUOM01, displayExpr: 'NAME', valueExpr: 'CODE' }
        },
        { dataField: 'UNIT_PRICE', caption: this.$t('unit_price'), allowEditing: true, formatFloat: '0', visible: false },
        { dataField: 'DESCRIPTION', caption: this.$t('remark'), allowEditing: true }
      ]
    },
    /*NOTE: */
    async onAfterImport(obj) {
      const dso = {
        type: "list",
        selpro: "CW_SEL_CS30011_POP01_IMP_1",
        para: [this.imp_execkey],
      };
      this.dataList.lstImpDetail = await this._dsoCall(dso, "select", false);
      if (this.dataList.lstImpDetail.length > 0) {
        for (let i = 0; i < this.dataList.lstImpDetail.length; i++) {
          let insertRow = {};
          insertRow.PK = this._uniqueID();
          // insertRow.SEQ = this.$refs.grdDetail01.getDataSource().length + 1;
          insertRow.SEQ = this.dataList.lstImpDetail[i].SEQ;
          insertRow.CATEROGY = this.dataList.lstImpDetail[i].CATEROGY;
          insertRow.ITEM_CODE = this.dataList.lstImpDetail[i].ITEM_CODE;
          insertRow.ITEM_NAME = this.dataList.lstImpDetail[i].ITEM_NAME;
          insertRow.UOM = this.dataList.lstImpDetail[i].UOM;
          insertRow.W_COUNT = this.dataList.lstImpDetail[i].W_COUNT;
          insertRow.RI_PALLET_QTY = this.dataList.lstImpDetail[i].P_COUNT;
          insertRow.P_COUNT = this.dataList.lstImpDetail[i].P_COUNT;
          insertRow.QTY = this.dataList.lstImpDetail[i].QTY;
          insertRow.P_SIZE = this.dataList.lstImpDetail[i].P_SIZE;
          insertRow.LOT_NO = this.dataList.lstImpDetail[i].LOT_NO;
          insertRow.EXPIRE_DATE = this.dataList.lstImpDetail[i].EXPIRE_DATE;
          insertRow.MANUFACT_DATE = this.dataList.lstImpDetail[i].MANUFACT_DATE;
          insertRow.MEASURE_YN = "Y";
          insertRow.LABEL_ISSUE_YN = "Y";
          insertRow.STICK_YN = "Y";
          if (this.dataList.lstSettleOption01.length > 0) {
            insertRow.SETTLE_OPTION = this.dataList.lstSettleOption01[0]["CODE"];
          }
          insertRow.TLG_RO_M_PK = this.modelMaster.PK;
          insertRow.TLG_IT_ITEM_PK = this.dataList.lstImpDetail[i].TLG_IT_ITEM_PK;

          insertRow.TRUCK_NO_D = this.dataList.lstImpDetail[i].TRUCK_NO_D;
          insertRow.CONS_ORDER_NO = this.dataList.lstImpDetail[i].CONS_ORDER_NO;
          insertRow.CONS_ITEM_STATUS = this.dataList.lstImpDetail[i].CONS_ITEM_STATUS;
          insertRow.TLG_RO_D_IMP_1_PK = this.dataList.lstImpDetail[i].PK;

          this.$refs.grdDetail01.onAdd(insertRow,true);

          if (!this._hasValue(this.modelMaster.TRUCK_NO)) {
            this.modelMaster.TRUCK_NO = this.dataList.lstImpDetail[i].TRUCK_NO;
          }

        }
      }
      this.imp_execkey = this._uniqueID();
    },
    onAddNew_Master() {
      this.modelMaster.LIST_LOCATION_RI = "";
      this.modelMaster.PK = "";
      this.modelMaster.RO_DATE = this._CurrentDate("-");
      this.modelMaster.INCOME_PLAN_DATE = this._CurrentDate("-");
      this.modelMaster.RO_NO = "***New R/O***";
      this.modelMaster.BL_NO = "";
      this.modelMaster.TCO_BUSPARTNER_PK = "";
      this.modelMaster.PARTNER_NAME = "";
      this.modelMaster.PARTNER_TYPE = "";
      this.modelMaster.ORIGIN = "";
      this.modelMaster.ADDRESS = "";
      this.modelMaster.TRUCK_NO = "";
      this.modelMaster.CARTON_QTY = 0;
      this.modelMaster.DESCRIPTION = "";
      this.modelMaster.CONSIG_PIC_PK = "";
      this.modelMaster.CONSIG_PIC_NAME = "";
      //this.modelMaster.INCOME_STATUS =this.dataList.lstIncomeStatus01[0]["CODE"];
      this.modelMaster.CONTACT_NO = "";
      this.modelMaster.INCOME_TYPE = "01" //this.dataList.lstIncomeType01[0]["CODE"];
      this.modelMaster.SLIP_STATUS = "";
      this.modelMaster.STATUS = "0";
      this.modelMaster.LIST_RI_NO = "";
      this.modelMaster.MADE_BY = this.user.USER_ID + ' - ' + this.user.USER_NAME;
      this.modelMaster.STORAGE_TYPE = this.dataList.lstStorageType[0]["CODE"];
      this.modelMaster.RO_TYPE = this.dataList.lstROTYPE[0]["CODE"];
      this.modelMaster.TEMP = "";
      this.modelMaster.RO_IN_TYPE = this.dataList.lstRoInType[0]["CODE"];
			this.modelMaster.ORD_SLIP_NO = "";
      try {
        this.$refs.grdDetail01.Clear();
      } catch {

      };
      this.itemsCount = 0;

    },

    async onUpdMaster(p_action) {
      await this._clearCache("N");
      this.modelMaster._rowstatus = p_action.toString().toUpperCase();
      const dso = {
        type: "control",
        selpro: "CW_SEL_CS30011_POP01_1",
        updpro: "CW_UPD_CS30011_POP01_1",
        para: [this.modelMaster.TLG_RO_M_HIS_PK],
        elname: [
          "_rowstatus",
          "TLG_RO_M_HIS_PK",
          "PK",
          "TCO_COMPANY_PK",
          "TCO_BUSPLACE_PK",
          "RO_DATE",
          "INCOME_PLAN_DATE",
          "RO_NO",
          "BL_NO",
          "TCO_BUSPARTNER_PK",
          "PARTNER_NAME",
          "PARTNER_TYPE",
          "ORIGIN",
          "ADDRESS",
          "TRUCK_NO",
          "CARTON_QTY",
          "DESCRIPTION",
          "CONSIG_PIC_PK",
          "CONSIG_PIC_NAME",
          "INCOME_STATUS",
          "CONTACT_NO",
          "INCOME_TYPE",
          "SLIP_STATUS",
          "REVISION",
          "RO_TYPE",
          "TEMP",
          "RO_IN_TYPE",
					"ORD_SLIP_NO"
        ],
        data: this.modelMaster,
      };
      let rows = await this._dsoCall(dso, p_action, false);
      if (rows) {
        if (p_action == "delete") {
          this.isRefresh = 1;

          if (rows["_rowstatus"] == 'i') //if (!this._hasValue(rows["PK"]))
          {
            this.onAddNew_Master();
          } else {
            this.Get_VersionByRO(rows["PK"], rows["TLG_RO_M_HIS_PK"]);
          }

        } else {
          this.modelMaster = {
            ...rows
          };
          if (p_action == 'update' || p_action == 'insert') {
            this.isRefresh = 1;
						let arr01 = this.$refs.grdDetail01.getDataSource()
            for (let i = 0; i < arr01.length; i++) {
              if (!this._hasValue(arr01[i].TLG_RO_M_PK)) {
                this.$refs.grdDetail01.onSetAll("TLG_RO_M_PK", this.modelMaster.PK, false);
              }
              if (!this._hasValue(arr01[i].TLG_RO_M_HIS_PK)) {
                this.$refs.grdDetail01.onSetAll("TLG_RO_M_HIS_PK", this.modelMaster.TLG_RO_M_HIS_PK, false);
              }
            }
            for (let j = 0; j < this.$refs.grdDetail02.getDataSource().length; j++) {
              if (!this._hasValue(this.$refs.grdDetail02.getDataSource()[j].TLG_RO_M_PK)) {
                this.$refs.grdDetail02.getDataSource()[j].TLG_RO_M_PK = this.modelMaster.PK;
              }
              if (!this._hasValue(this.$refs.grdDetail02.getDataSource()[j].TLG_RO_M_HIS_PK)) {
                this.$refs.grdDetail02.getDataSource()[j].TLG_RO_M_HIS_PK = this.modelMaster.TLG_RO_M_HIS_PK;
              }
            }
            this.onSaveGridDetail();
          } else if (p_action == "select") {
            this.onSearchGridDetail();
          }
        }
      }
    },

		onUpdateSeq2(data = []) {
			// tạm ngưng func này lại
			// let check = true
			// if(this.modelMaster.STATUS == '3'){
			// 	check = false
			// 	return
			// }
			// setTimeout(() => {
			// 	let arr01 = data
			// 	if (arr01.length > 0) {
			// 		arr01.forEach((item, index) => {
			// 			if (check) {
			// 				if (index == arr01.length - 1) {
			// 					check = false
			// 					return
			// 				}
			// 				if (item.SEQ == null) {
			// 					item.SEQ = 0
			// 				}
			// 				if (item.SEQ - arr01[index + 1].SEQ != 1 && item.SEQ - arr01[index + 1].SEQ != -1) {
			// 					check = false
			// 					this.$refs.grdDetail01.autoMakeSEQ('SEQ', 1)
			// 					setTimeout(() => {
			// 						this.$refs.grdDetail01.saveData()
			// 					}, 800);
			// 				}
			// 			}
			// 		});
			// 	}
			// }, 300);
		},
		onUpdateSeq1(data = []) {
			this.$refs.grdDetail01.autoMakeSEQ('SEQ', 1);
		},

    onCheckUpdated(e, colName) {
      this.InputProcess(e.row, e.datafield, e.rowindex);
    },

    InputProcess(item, col, index) {
      var dQty = 0;

      if (col == "W_COUNT" || col == "P_COUNT") {
        dQty = Number(item.W_COUNT) * Number(item.P_COUNT);
        // item.QTY = dQty;
				this.$refs.grdDetail01.onSet("QTY", dQty, true, index);
				if(this.typeSite == 'LGL')this.$refs.grdDetail01.onSet("RI_PALLET_QTY", item.P_COUNT, true, index);
      }
    },

    onAfterLoadGrid(id) {
      this.itemsCount = this.$refs.grdDetail01.getDataSource().length;
    },
    /* ---------------------*/
    onSearchGridDetail() {
      this.$refs.grdDetail01.loadData();
      this.$refs.grdDetail02.loadData();
    },
    /* ---------------------*/
    onSaveGridDetail() {
      this.$refs.grdDetail01.saveData();
      this.$refs.grdDetail02.saveData()
    },
    /* ---------------------*/
    onDeleteGridDetail() {
      this.$refs.grdDetail01.deleteRows()
    },
    onUnDeleteGridDetail() {
      this.$refs.grdDetail01.unDeleteRows()
    },

    onShowFile(row) {
			if(!this.modelMaster.ORD_SLIP_NO || this.modelMaster.ORD_SLIP_NO == ""){
				this.showNotification("warning",this.$t("ord_slip_no_is_empty!_do_not_attach_file"))
				return
			}
			this.objSend2.TOTAL_ORDER_NUMBER = this.modelMaster.ORD_SLIP_NO
			// this.objSend2.TOTAL_ORDER_NUMBER = this.modelMaster.SLIP_NO
			this.objSend2.PRODUCT_CODE = row.ITEM_CODE
			this.$refs.refAttachments.dialogIsShow = true;
		},
    onCellDbClick(_event) {
      this.cellDblClickGrdDetail = _event;
			this.TLG_RO_D_PK1 = _event.data.TLG_RO_D_PK
      this.objClick = _event.column.datafield;
      switch (_event.column.datafield) {
        case "MEASURE_ITEM_NM":
        case "LABEL_ITEM_NM":
        case "STICKER_STICK_NM":
          this.$refs.refFreeItem2Dialog.dataGrid1 = [];
          this.$refs.refFreeItem2Dialog.dataGrid2 = [];
          this.$refs.refFreeItem2Dialog.P_TCO_COMPANY_PK = this.modelMaster.TCO_COMPANY_PK;
          this.$refs.refFreeItem2Dialog.P_TCO_BUSPLACE_PK = this.modelMaster.TCO_BUSPLACE_PK;
          this.$refs.refFreeItem2Dialog.P_TCO_BUSPARTNER_PK = this.modelMaster.TCO_BUSPARTNER_PK;
          this.$refs.refFreeItem2Dialog.P_PRICE_DATE = this.modelMaster.RO_DATE;
          this.$refs.refFreeItem2Dialog.dialogIsShow = true;
          break;
					case "ATTACH_FILE":
						this.onShowFile(_event.data);
						break;

      }
    },

    onClearData(obj) {
      switch (obj) {
        case 'CUSTOMER01':
          this.modelMaster.TCO_BUSPARTNER_PK = "";
          this.modelMaster.PARTNER_NAME = "";
          this.modelMaster.CONSIG_PIC_PK = "";
          this.modelMaster.CONSIG_PIC_NAME = "";
          break;
        case 'COSIGNOR_PIC':
          this.modelMaster.CONSIG_PIC_PK = "";
          this.modelMaster.CONSIG_PIC_NAME = "";
          break;
      }

    },
    callBackData(item) {
      if (item) {
        if (this.objClick == 'CUSTOMER01') {
          this.modelMaster.TCO_BUSPARTNER_PK = item.PK;
          this.modelMaster.PARTNER_NAME = item.PARTNER_ID + " - " + item.PARTNER_NAME;
          this.modelMaster.CONSIG_PIC_PK = item.TCO_BUSPARTNER_CONFIRM_PK;
          this.modelMaster.CONSIG_PIC_NAME = item.TCO_BUSPARTNER_CONFIRM_NAME;
          this.modelMaster.CONTACT_NO = item.TCO_BUSPARTNER_CONFIRM_PHONE_NUMBER;
          this.modelMaster.PARTNER_TYPE = item.PARTNER_TYPE;
          this.modelMaster.ADDRESS = item.ADDR1;
        } else if (this.objClick == 'COSIGNOR_PIC') {
          this.modelMaster.CONSIG_PIC_PK = item.PK;
          this.modelMaster.CONSIG_PIC_NAME = item.CONFIRM_NAME;
          this.modelMaster.CONTACT_NO = item.PHONE_NUMBER;
        } else if (this.objClick == 'RI_LOCATION') {
          this.modelMaster.LIST_LOCATION_RI = item;
        }
      }
    },

    callBackPartnerItem(objData) {
      if (objData) {
        for (let i = objData.length - 1; i >= 0; i--)
        //for(let i =0 ; i < objData.length; i++  )
        {
          let insertRow = {};
          insertRow.PK = this._uniqueID();
          insertRow.SEQ = this.$refs.grdDetail01.getDataSource().length + 1;
          insertRow.CATEROGY = objData[i].GRP_NM;
          insertRow.ITEM_CODE = objData[i].ITEM_CODE;
          insertRow.ITEM_NAME = objData[i].ITEM_NAME;
          insertRow.UOM = objData[i].UOM;
          insertRow.W_COUNT = this._hasValue(objData[i].WEIGHT_UNIT) ? objData[i].WEIGHT_UNIT : 0;
          insertRow.RI_PALLET_QTY = this._hasValue(objData[i].RI_PALLET_QTY) ? objData[i].RI_PALLET_QTY : 0;
          insertRow.P_COUNT = 0;
          insertRow.QTY = 0;
          insertRow.P_SIZE = "";
          insertRow.LOT_NO = "";
          insertRow.EXPIRE_DATE = "";
          insertRow.MANUFACT_DATE = "";
          insertRow.MEASURE_YN = "Y";
          insertRow.LABEL_ISSUE_YN = "Y";
          insertRow.STICK_YN = "Y";
          if (this.dataList.lstSettleOption01.length > 0) {
            insertRow.SETTLE_OPTION = this.dataList.lstSettleOption01[0]["CODE"];
          }
          insertRow.TLG_RO_M_PK = this.modelMaster.PK;
          insertRow.TLG_IT_ITEM_PK = objData[i].TLG_IT_ITEM_PK;

          this.$refs.grdDetail01.onAdd(insertRow,true);
        }
        // objData.forEach(item => {
        //   let insertRow = {};                     
        //   insertRow.PK = this._uniqueID(); 
        //   insertRow.SEQ = this.$refs.grdDetail01.getDataSource().length + 1 ; 
        //   insertRow.CATEROGY = item.GRP_NM;                              
        //   insertRow.ITEM_CODE = item.ITEM_CODE;
        //   insertRow.ITEM_NAME = item.ITEM_NAME;                   
        //   insertRow.UOM = item.UOM;
        //   insertRow.W_COUNT =  this._hasValue(item.WEIGHT_UNIT) ? item.WEIGHT_UNIT : 0;
        //   insertRow.RI_PALLET_QTY =  this._hasValue(item.RI_PALLET_QTY) ? item.RI_PALLET_QTY : 0;
        //   insertRow.P_COUNT =  0;
        //   insertRow.QTY =  0;
        //   insertRow.P_SIZE =  "";
        //   insertRow.LOT_NO =  "";
        //   insertRow.EXPIRE_DATE =  "";
        //   insertRow.MANUFACT_DATE =  "";         
        //   insertRow.MEASURE_YN =  "Y";
        //   insertRow.LABEL_ISSUE_YN = "Y";   
        //   insertRow.STICK_YN =  "Y";                    
        //   if(this.dataList.lstSettleOption01.length > 0)
        //   {
        //     insertRow.SETTLE_OPTION = this.dataList.lstSettleOption01[0]["CODE"];
        //   } 
        //   insertRow.TLG_RO_M_PK = "";
        //   insertRow.TLG_IT_ITEM_PK = item.TLG_IT_ITEM_PK; 

        //   this.$refs.grdDetail01.onAdd(insertRow); 
        // });

        //this.onAfterLoadGrid(1);
      }
    },

    callBackFreeItem(objData) {
      if (objData) {
        objData.forEach((item) => {
          let insertRow = {};
          insertRow.PK = this._uniqueID();
          insertRow.SEQ = this.$refs.grdDetail02.getDataSource().length + 1;
          insertRow.CATEROGY = item.GRP_NM;
          insertRow.ITEM_CODE = item.ITEM_CODE;
          insertRow.ITEM_NAME = item.ITEM_NAME;
          insertRow.UOM = item.UOM;
          insertRow.UNIT_PRICE = item.UNIT_PRICE;
          insertRow.DESCRIPTION = "";
          insertRow.TLG_IT_ITEM_PK = item.TLG_IT_ITEM_PK;
          insertRow.TLG_RO_M_PK = this.modelMaster.PK;
          insertRow.TLG_RO_M_HIS_PK = "";
          this.$refs.grdDetail02.addRowStruct(insertRow);
        });
      }
    },

    callBackFreeItem2(item) {
      if (item) {
        if (this.objClick == 'MEASURE_ITEM_NM') {
          this.$refs.grdDetail01.setCellValue("MEASURE_ITEM_PK", item.TLG_IT_ITEM_PK, this.cellDblClickGrdDetail.data.PK);
          this.$refs.grdDetail01.setCellValue("MEASURE_ITEM_NM", item.ITEM_CODE + '-' + item.ITEM_NAME, this.cellDblClickGrdDetail.data.PK);
        } else if (this.objClick == 'LABEL_ITEM_NM') {
          this.$refs.grdDetail01.setCellValue("LABEL_ITEM_PK", item.TLG_IT_ITEM_PK, this.cellDblClickGrdDetail.data.PK);
          this.$refs.grdDetail01.setCellValue("LABEL_ITEM_NM", item.ITEM_CODE + '-' + item.ITEM_NAME, this.cellDblClickGrdDetail.data.PK);
        } else if (this.objClick == 'STICKER_STICK_NM') {
          this.$refs.grdDetail01.setCellValue("STICKER_STICK_PK", item.TLG_IT_ITEM_PK, this.cellDblClickGrdDetail.data.PK);
          this.$refs.grdDetail01.setCellValue("STICKER_STICK_NM", item.ITEM_CODE + '-' + item.ITEM_NAME, this.cellDblClickGrdDetail.data.PK);
        }
      }
    },

    onClickLabel(obj) {
      this.objClick = obj;
      switch (obj) {
        case 'CUSTOMER01':
          this.$refs.delitoDialog.dialogIsShow = true;
          break;
        case 'COSIGNOR_PIC':
          if (!this._hasValue(this.modelMaster.TCO_BUSPARTNER_PK)) {
            return;
          }
          this.$refs.refPartnerConfirmDialog.P_TCO_BUSPARTNER_PK = this.modelMaster.TCO_BUSPARTNER_PK;
          this.$refs.refPartnerConfirmDialog.P_BUSPARTNER_NM = this.modelMaster.PARTNER_NAME;
          this.$refs.refPartnerConfirmDialog.dialogIsShow = true;
          break;
        case 'RI_LOCATION':
          this.$refs.refViewLocationDialog.locatoinStorageType = this.modelMaster.STORAGE_TYPE;
          this.$refs.refViewLocationDialog.locationPartnerPK = this.modelMaster.TCO_BUSPARTNER_PK;
          this.$refs.refViewLocationDialog.locatoinLocID = this.modelMaster.LIST_LOCATION_RI;

          this.$refs.refViewLocationDialog.dialogIsShow = true;
          break;
      }
    },

    onClickButton(obj) {
      switch (obj) {
        case "btnUpdateSeq":
          this.onUpdateSeq1();
          break;
        case "btnAddNewMaster":
          this.onAddNew_Master();
          break;
        case "btnSaveMaster":
          this.objClick = "btnSaveMaster";
          this.$refs.confirmDialog.showConfirm(this.$t("do_you_want_save"));
          break;
        case "btnDeleteMaster":
          this.objClick = "btnDeleteMaster";
          this.$refs.confirmDialog.showConfirm(this.$t("do_you_want_delete"), "warning");
          break;
        case "btnAddNewDetail01":
          if (!this._hasValue(this.modelMaster.TCO_BUSPARTNER_PK) || !this._hasValue(this.modelMaster.TCO_BUSPLACE_PK)) {
            this.showNotification("danger", this.$t("pls_choose_consignor_first"), "");
            return;
          }
          this.$refs.refPartnerItemDialog.dataGrid1 = [];
          this.$refs.refPartnerItemDialog.dataGrid2 = [];
          this.$refs.refPartnerItemDialog.P_TCO_BUSPARTNER_PK = this.modelMaster.TCO_BUSPARTNER_PK;
          this.$refs.refPartnerItemDialog.dialogIsShow = true;
          break;
        case "btnSaveDetail01":
          this.objClick = "btnSaveDetail01";
          this.$refs.confirmDialog.showConfirm(this.$t("do_you_want_save"));
          break;
        case "btnDeleteDetail01":
          this.objClick = "btnDeleteDetail01";
          this.$refs.confirmDialog.showConfirm(this.$t("do_you_want_delete"), "warning");
          break;
        case "btnUnDeleteDetail01":
          this.$refs.grdDetail01.unDeleteRows();
          break;

        case "btnAddNewDetail02":
          this.$refs.refFreeItemDialog.dataGrid1 = [];
          this.$refs.refFreeItemDialog.dataGrid2 = [];
          this.$refs.refFreeItemDialog.P_TCO_COMPANY_PK = this.modelMaster.TCO_COMPANY_PK;
          this.$refs.refFreeItemDialog.P_TCO_BUSPLACE_PK = this.modelMaster.TCO_BUSPLACE_PK;
          this.$refs.refFreeItemDialog.P_TCO_BUSPARTNER_PK = this.modelMaster.TCO_BUSPARTNER_PK;
          this.$refs.refFreeItemDialog.P_PRICE_DATE = this.modelMaster.RO_DATE;
          this.$refs.refFreeItemDialog.dialogIsShow = true;

          break;
        case "btnSaveDetail02":
          this.objClick = "btnSaveDetail02";
          this.$refs.confirmDialog.showConfirm(this.$t("do_you_want_save"));
          break;
        case "btnDeleteDetail02":
          this.objClick = "btnDeleteDetail02";
          this.$refs.confirmDialog.showConfirm(this.$t("do_you_want_delete"), "warning");
          break;
        case "btnUnDeleteDetail02":
          this.$refs.grdDetail02.unDeleteRows();
          break;

        case "btnSubmit":
          this.objClick = "btnSubmit";
          this.$refs.confirmDialog.showConfirm(this.$t("do_you_want_confirm"));
          break;
        case "btnCancel":
          this.objClick = "btnCancel";
          this.$refs.confirmDialog.showConfirm(this.$t("do_you_want_cancel"), "warning");
          break;

        case "btnRevision":
          this.objClick = "btnRevision";
          this.$refs.confirmDialog.showConfirm(this.$t("do_you_want_make_new_version"));
          // this.On_Revision();
          break;

        case "btnPrint":
          this.onReport(this.modelMaster.PK);
          break;

        case "btnAttach":
          if (!this._hasValue(this.modelMaster.PK)) {
            return;
          }
          this.$refs.refFilesUploadDialog.dataGrid1 = [];
          this.$refs.refFilesUploadDialog.P_MASTER_PK = this.modelMaster.PK;
          this.$refs.refFilesUploadDialog.isApprove = (this.modelMaster.STATUS == 0);
          this.$refs.refFilesUploadDialog.dialogIsShow = true;
          break;

        case "btnMakeRI":
          if (!this._hasValue(this.modelMaster.PK)) {
            return;
          }
          this.objClick = "btnMakeRI";
          this.$refs.confirmDialog.showConfirm(this.$t("do_you_want_make_RI"));
          break;

        case "btnViewRI":

          if (!this._hasValue(this.modelMaster.PK)) {
            return;
          }
          this.$refs.refViewRIDialog.P_MASTER_PK = this.modelMaster.PK;
          this.$refs.refViewRIDialog.isApprove = (this.modelMaster.STATUS == 3);
          this.$refs.refViewRIDialog.dialogIsShow = true;

          break;
					case "btnMakeRI2":
          if (!this._hasValue(this.modelMaster.PK)) {
            return;
          }
          this.objClick = "btnMakeRI2";
          this.$refs.confirmDialog.showConfirm(this.$t("do_you_want_make_ri_without_detail"));
          break;	

        case "btnSaveDetail1":
					this.$refs.grdDetail01.saveData()
					break;
        case "btnCopyItem1":
					this.onCopy1()
					break;
        case "btnNewItem":
          this.$refs.refcreatnewitemdialog.dialogIsShow = true;
          //this.objClick = "btnNewItem";
          //this.$refs.confirmDialog.showConfirm(this.$t("do_you_want_change_to_form_item_management"));            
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
            case "btnDeleteMaster":
              this.onUpdMaster("delete");
              break;
            case "btnSaveDetail01":
              this.$refs.grdDetail01.saveData();
              break;
            case "btnDeleteDetail01":
              this.$refs.grdDetail01.deleteRows();
              //this.onAfterLoadGrid(1);
              break;
            case "btnSaveDetail02":
              this.$refs.grdDetail02.saveData();
              break;
            case "btnDeleteDetail02":
              this.$refs.grdDetail02.deleteRows();
              break;
            case "btnSubmit":
              this.onProcess("CONFIRM");
              break;
            case "btnCancel":
              this.onProcess("CANCEL");
              break;
            case "btnRevision":
              this.On_Revision();
              break;
            case "btnMakeRI":
              this.onMakeRI();
              break;
            case "btnNewItem":
              this.onChangeMenu();
              break;
							case "btnMakeRI2":
              this.onMakeRI2();
              break;	
          }

          break;
      }
    },

    onProcess(pos) {
      switch (pos) {
        case 'CONFIRM':
        case 'CANCEL':
          this.onConfirm(pos);;
          break;
      }
    },

    onChangeField(obj) {
      switch (obj) {
        case "lstCompany1":
          this.LG_SEL_WMS_BIZ([
            this.modelMaster.TCO_COMPANY_PK
          ]);
          break;
      }
    },
    /*NOTE: */
    async onConfirm(action) {
      const dso = {
        type: "process",
        updpro: "CW_PRO_CS30011_POP01_1",
        para: [action, this.modelMaster.TLG_RO_M_HIS_PK, this.modelMaster.PK],
      };
      let row = await this._dsoCall(dso, action, false);
      if (row) {
        this.isRefresh = 1;
        this.showNotification("success", "Information", this.$t("success"));
        this.onUpdMaster("select");
      }
    },
    /*NOTE: */
    async SYS_SEL_LIST_COMPANY(_param) {
      const dso = {
        type: "list",
        selpro: "SYS_SEL_LIST_COMPANY",
        para: _param,
      };
      this.dataList.lstCompany1 = await this._dsoCall(dso, "select", false);
      if (this.dataList.lstCompany1.length > 0) {
        this.modelMaster.TCO_COMPANY_PK = this.dataList.lstCompany1[0]["PK"];
      }
      this.onChangeField("lstCompany1");
    },
    /*NOTE: */
    async LG_SEL_WMS_BIZ(_param) {
      const dso = {
        type: "list",
        selpro: "LG_SEL_WMS_BIZ",
        para: _param,
      };
      this.dataList.lstBizCenter1 = await this._dsoCall(dso, "select", false);
      if (this.dataList.lstBizCenter1.length > 0) {
        this.modelMaster.TCO_BUSPLACE_PK = this.dataList.lstBizCenter1[0]["PK"];
      }
      //this.$refs.grdDetail01.reRender(); 
    },
    async getListCodes() {
      let lstCommoncode = await this._getCommonCode2(['LGIN0220', 'CS0040','CS96001'], this.user.TCO_COMPANY_PK);
      this.dataList.lstStorageType = lstCommoncode[0];
      this.dataList.lstROTYPE = lstCommoncode[1];
      this.dataList.lstSettleOption02 = lstCommoncode[2];
			this.dataList.lstSettleOption02.unshift({
				NAME: " ",CODE:""
			})

			if(this.$refs.refViewLocationDialog) this.$refs.refViewLocationDialog.lstStorageType = lstCommoncode[0];

      // this.dataList.lstPartnerType01 = lstCommoncode[0];
      // this.dataList.lstOrigin01 = lstCommoncode[1];
      // this.dataList.lstIncomeType01 = lstCommoncode[2];
      // this.dataList.lstIncomeStatus01 = lstCommoncode[3];   
			this.initHeader()
    },
    async SYS_SEL_LIST_UOM(_param) {
      const dso = {
        type: "list",
        selpro: "lg_lst_uom",
        para: _param,
      };
      this.dataList.lstUOM01 = await this._dsoCall(dso, "select", false);
    },
    /*NOTE: */
    async Get_VersionByRO(p_tlg_ro_m_pk, p_tlg_ro_m_his_pk) {
      //this.On_ResetPop(); 
      this.cbo_version = [];
      this.sel_version = ""
      const dso = {
        type: "list",
        selpro: "CW_PRO_CS30011_VER_NOCACHE",
        para: [this.modelMaster.TCO_COMPANY_PK, p_tlg_ro_m_pk, p_tlg_ro_m_his_pk]
      };
      const result = await this._dsoCall(dso, "select", false);
      if (result) {
        this.cbo_version = result;
        this.sel_version = p_tlg_ro_m_his_pk;
      } else {
        this.cbo_version = [];
        this.sel_version = ""
      }
    },

    async On_Revision(obj) {
      const dso = {
        type: "process",
        updpro: "CW_PRO_CS30011_RVS_RO",
        para: [this.modelMaster.TCO_COMPANY_PK, this.modelMaster.TLG_RO_M_HIS_PK, this.modelMaster.PK]
      };
      const result = await this._dsoCall(dso, "process", false);
      var color_msg = result[0].STATUS == 'E' ? "warning" : "success";
      this.showNotification(color_msg, this.$t(result[0].ERROR_ID) + ": " + result[0].ERROR_NAME, "", 5000);
      if (result[0].REVISION > 1) {
        this.isRefresh = 1;
        this.Get_VersionByRO(result[0].RO_PK, result[0].RO_HIS_PK);
      }
    },

    async onChangeMenu(obj) {
      this.dialogIsShow = false;
      this._openFormInLayout('8040010');
    },

    async onMakeRI(obj) {
      const dso = {
        type: "process",
        updpro: "CW_PRO_CS30011_RI_01",
        para: [this.modelMaster.PK, this.modelMaster.STORAGE_TYPE, this.modelMaster.LIST_LOCATION_RI]
      };
      const result = await this._dsoCall(dso, "process", false);
      var color_msg = result[0].STATUSCODE == 'Y' ? "warning" : "success";
      this.showNotification(color_msg, this.$t(result[0].ERROR_ID) + ": " + result[0].ERROR_NAME, "", 5000);
      this.onUpdMaster("select");
    },
		async onMakeRI2(obj) {
      const dso = {
        type: "process",
        updpro: "CW_PRO_CS30011_RI_02",
        para: [this.modelMaster.PK, this.modelMaster.STORAGE_TYPE, this.modelMaster.LIST_LOCATION_RI]
      };
      const result = await this._dsoCall(dso, "process", false);
      var color_msg = result[0].STATUSCODE == 'Y' ? "warning" : "success";
      this.showNotification(color_msg, this.$t(result[0].ERROR_ID) + ": " + result[0].ERROR_NAME, "", 5000);
      this.onUpdMaster("select");
    },

    callBackDataPop06(obj) {
      if (obj == 1) {
        this.isRefresh = 1;
        this.onUpdMaster("select");
      }
    },

    async onReport(PK) {
			let p_param = [PK];
      let report_no = "01";
      let report_path = "";
      let report_name = "";
      let excel = [];
      let report_name_ext = "pdf";
			
      switch (report_no) {
        case "01": {
          report_path = "report/CS/30/rpt_CS30011_01.xlsx";
          report_name = "rpt_CS30011_01." + report_name_ext;

          excel = [
            //sheet1
            {
              sheet: 1,
              insertRange: [{ range: "A1:Z3", proc: "CW_RPT_BUSPLACE_INFO", params: [this.modelSearch.P_TAC_ABPL_PK] }, //header
                { range: "A4:Z25", proc: "CW_RPT_CS30011_01_1", params: [...p_param] }, //master
              ],
              insertRows: [{ startRow: 17, proc: "CW_RPT_CS30011_01_2", params: [...p_param], stringColumns: ["ITEM_CODE", "ITEM_NAME"], }],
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
      const res = await this.$axios.$get('/dso/makereport', {
        responseType: "blob",
        params: {
          template: report_path,
          excel: JSON.stringify(excel),
          convert: report_name_ext
        }
      });
      if (res) {
        this._ExcelSaveAs(res, report_name);
      } else {
        this.showNotification( "danger", this.$t("fail_to_export_report"), "", 4000 );
      }

    },

  }
};
</script>

<style lang="scss" scoped>
.btn { min-width: 100px; min-height: 30px; max-width: 100px; max-height: 30px; }

.fullscreen-wrapper {
  width: 100%;
  height: 100%;
  background: #ffffff;
  flex-direction: column;
  align-items: end;
  justify-content: end;
  padding: 5px;
}
</style>