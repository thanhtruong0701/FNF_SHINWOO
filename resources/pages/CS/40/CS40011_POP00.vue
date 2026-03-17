<template>
<v-container fluid class="pa-0" v-resize="onResize">
  <v-dialog v-model="DLG_NEW_UPDATE" max-width="1800">
    <v-card>
      <v-card-title class="headline primary-gradient white--text py-2">
        <span>{{ $t("dispatch_order") }}</span>
        <v-spacer></v-spacer>
        <v-icon dark @click="DLG_NEW_UPDATE = false">mdi-close-thick</v-icon>
      </v-card-title>
      <v-card-actions>
        <v-container fluid class="pt-0">
          <v-row no-gutters>  
						<v-col md="2" class="pt-0" align="right" justify="space-between">                           
            </v-col>                 
            <v-col md="10" class="pt-0" align="right" justify="space-between">
              <v-row justify="end" class="mr-1">    
								<BaseSelect :label="$t('version')" v-model="sel_version" :lstData="cbo_version" item-text="NAME" item-value="CODE" />
                <BaseButton icon_type="add_new" :btn_text="$t('revision')" :disabled="btn_revision" @onclick="On_Click('REVISION')" />            
                <BaseButton icon_type="add_new" :btn_text="$t('new')" @onclick="On_Click('NEW')" />
                <BaseButton icon_type="save" :btn_text="$t('save')" :disabled="btn_save" @onclick="onClick01('save1')" />
                <BaseButton icon_type="confirm" :btn_text="$t('confirm')" :disabled="btn_confirm" @onclick="onClick01('confirm1')" />
                <BaseButton icon_type="cancel" :btn_text="$t('cancel')" :disabled="btn_cancel" @onclick="On_Click('CANCEL')" />
                <BaseButton icon_type="delete" :btn_text="$t('delete')" :disabled="btn_delete" @onclick="On_Click('DELETE')" />
                <BaseButton icon_type="print" :btn_text="$t('print')" :disabled="POP_DATA.OUT_STATUS != 'COMPLETE'" @onclick="On_Click('PRINT2')" />
                <BaseButton icon_type="attach" :btn_text="$t('attached_file')" :disabled="btn_upload" @onclick="On_Click('ATTACHED_FILE')" />
                <BaseButton icon_type="process" :btn_text="$t('make_di')" :disabled="!(POP_DATA.DO_SLIP_STATUS == '3' && POP_DATA.WMS_YN == 'Y' && !_hasValue(POP_DATA.LIST_DI_NO))" @onclick="On_Click('MAKE_DI')" />
                <BaseButton icon_type="view" :btn_text="$t('view_di')" :disabled="!(_hasValue(POP_DATA.LIST_DI_NO) && POP_DATA.WMS_YN == 'Y')" @onclick="On_Click('VIEW_DI')" />
                <BaseButton icon_type="process" :btn_text="$t('make_di_no_detail')" :disabled="!(POP_DATA.DO_SLIP_STATUS == '3' && POP_DATA.WMS_YN == 'Y' && !_hasValue(POP_DATA.LIST_DI_NO))" @onclick="On_Click('MAKE_DI2')" /> 
              </v-row>
            </v-col>
          </v-row>
          <v-spacer></v-spacer>
          <v-row no-gutters class="pl-1 pr-1 pt-1 pb-2">
            <v-col cols="12">
              <v-row no-gutters class="pb-2">
                <v-col cols="12">
                  <v-card>
                    <v-row class="pl-5 pr-5">
                      <v-col cols="2">
                        <BaseSelect :label="$t('company')" v-model="POP_DATA.DO_COMP_PK" :lstData="cbo_Company" item-text="TEXT" item-value="PK" disableSearch />
                      </v-col>
                      <v-col cols="2">
                        <BaseSelect :label="$t('biz_center')" v-model="POP_DATA.DO_BIZ" :lstData="cbo_Biz" item-text="TEXT" item-value="PK" disableSearch />
                      </v-col>
                      <v-col cols="2">
                        <v-text-field :readonly="true" disabled clearable dense hide-details :label="$t('do_no')" v-model="POP_DATA.DO_NO"></v-text-field>
                      </v-col>
                      <v-col cols="2">
                        <date-picker :defaultType="'today'" :isClearable="true" :isDisabled="false" :label="$t('do_date')" :inputValue="POP_DATA.DO_DT" @returnValue="POP_DATA.DO_DT = $event"></date-picker>
                      </v-col>
                      <v-col cols="2">
                        <date-picker :defaultType="''" :isClearable="true" :isDisabled="false" :label="$t('out_plan_date')" :inputValue="POP_DATA.DO_OUT_PLAN_DT" @returnValue="POP_DATA.DO_OUT_PLAN_DT = $event"></date-picker>
                      </v-col>
											<v-col cols="2">
                        <v-text-field dense hide-details readonly :label="$t('list_di_no')" v-model="POP_DATA.LIST_DI_NO"></v-text-field>
                      </v-col>
                    </v-row>
                    <v-row class="pl-5 pr-5">
                      <v-col cols="2">
                        <v-text-field clearable dense hide-details :label="$t('ct_no')" v-model="POP_DATA.DO_CT_NO"></v-text-field>
                      </v-col>
                      <v-col cols="2">
                        <v-select disabled dense hide-details item-value="CODE" item-text="NAME" :label="$t('out_type')" :items="p_cbo_out" v-model="POP_DATA.DO_OUT_TYPE"></v-select>
                      </v-col>
                      <v-col cols="2">
                        <v-select disabled dense hide-details item-value="CODE" item-text="NAME" :label="$t('slip_status')" :items="p_cbo_status" v-model="POP_DATA.DO_SLIP_STATUS"></v-select>
                      </v-col>
                      <v-col cols="2">
                        <v-select disabled dense hide-details item-value="CODE" item-text="NAME" :label="$t('out_status')" :items="p_cbo_out_status" v-model="POP_DATA.OUT_STATUS"></v-select>
                      </v-col>
                      <v-col cols="2">
                        <BaseSelect :label="$t('storage_type')" v-model="POP_DATA.STORAGE_TYPE" :lstData="lstStorageType" item-text="NAME" item-value="CODE" disableSearch />
                      </v-col>
                      <v-col cols="2">
                        <BaseSelect :label="$t('do_out_type')" v-model="POP_DATA.DO_OUT_TYPE_2" :lstData="lstDoOutType" item-text="NAME" item-value="CODE" disableSearch />
                      </v-col>
                    </v-row>
                    <v-row class="pl-5 pr-5">
                      <v-col cols="4">
                        <v-text-field dense :readonly="true" hide-details :label="$t('consignor')" v-model="POP_DATA.DO_CONSIGNOR_NM">
                          <template v-slot:append>
                            <v-tooltip bottom>
                              <template v-slot:activator="{ on }">
                                <v-icon v-on="on" :color="currentTheme" @click="On_Click('CONSIGNOR_POP')">mdi-window-restore</v-icon>
                              </template>
                            </v-tooltip>
                            <v-tooltip bottom>
                              <template v-slot:activator="{ on }">
                                <v-icon v-on="on" :color="currentTheme" @click="POP_DATA.DO_CONSIGNOR_PK = '', POP_DATA.DO_CONSIGNOR_ID = '', POP_DATA.DO_CONSIGNOR_NM = '', POP_DATA.DO_ADDRESS = ''">mdi-eraser</v-icon>
                              </template>
                            </v-tooltip>

                          </template>
                        </v-text-field>
                      </v-col>
                      <v-col cols="4">
                        <v-text-field dense hide-details clearable :label="$t('address')" v-model="POP_DATA.DO_ADDRESS"></v-text-field>
                      </v-col>

                      <v-col cols="2">
                        <v-select disabled dense hide-details item-value="CODE" item-text="NAME" :label="$t('partner_type')" :items="p_cbo_partner" v-model="POP_DATA.DO_PARTNER_TYPE"></v-select>
                      </v-col>
                      <v-col cols="2">
                        <BaseSelect :label="$t('adjust_type')" v-model="POP_DATA.STK_ADJ_FG" :lstData="lstAdjType" :text_all="$t('all')" item-text="NAME" item-value="CODE" disableSearch />
                      </v-col>
                    </v-row>
                    <v-row class="pl-5 pr-5">
                      <v-col cols="2">
                        <v-text-field clearable dense hide-details :label="$t('truck_container')" v-model="POP_DATA.DO_TRUCK_CONTAINER">
                          <template v-slot:append>
                            <v-tooltip bottom>
                              <template v-slot:activator="{ on }">
                                <v-icon v-on="on" :disabled="!_hasValue(POP_DATA.PK)" :color="currentTheme" @click="onUpdateRemark()">mdi-content-save</v-icon>
                              </template>
                              <span>{{ $t("update_remark") }}</span>
                            </v-tooltip>
                          </template>
                        </v-text-field>
                      </v-col>
                      <v-col cols="2">
                        <v-text-field readonly dense hide-details :label="$t('consignor_pic')" v-model="POP_DATA.DO_CONSIGNOR_PIC">
                          <template v-slot:append>
                            <v-tooltip bottom>
                              <template v-slot:activator="{ on }">
                                <v-icon v-on="on" :color="currentTheme" @click="On_Click('CONSIGNOR_PIC')">mdi-window-restore</v-icon>
                              </template>
                            </v-tooltip>
                            <v-tooltip bottom>
                              <template v-slot:activator="{ on }">
                                <v-icon v-on="on" :color="currentTheme" @click="POP_DATA.CONSIG_PIC_PK = '', POP_DATA.DO_CONSIGNOR_PIC = ''">mdi-eraser</v-icon>
                              </template>
                            </v-tooltip>
                          </template>
                        </v-text-field>
                      </v-col>
                      <v-col cols="2">
                        <v-text-field clearable dense hide-details :label="$t('contact_no')" v-model="POP_DATA.DO_CONTACT_NO"></v-text-field>
                      </v-col>
                      <v-col cols="4">
                        <v-text-field clearable dense hide-details :label="$t('remark')" v-model="POP_DATA.DO_REMARK"></v-text-field>
                      </v-col>
                      <v-col cols="2">
                        <v-text-field clearable dense hide-details :label="$t('temp')" v-model="POP_DATA.TEMP"></v-text-field>
                      </v-col>
                    </v-row>
                  </v-card>
                </v-col>
              </v-row>
              <v-row no-gutters>
                <v-col md="1" class="pt-0" align="right" justify="space-between">
                  <v-row justify="begin" class="mr-1">
                    <BaseButton icon_type="process" :btn_text="$t('update_seq')" :disabled="isProcessing" @onclick="onClickButton('btnUpdateSeq')" />
                  </v-row>
                </v-col>
                <v-col md="3" class="pt-0" align="right" justify="space-between">
                  <v-row justify="begin" class="mr-1">
                    <GwImportExcelFile :label="$t('import_detail')" :impTempFile="imp_template_file" :impProc="imp_store_prod" :impStartRow="4" :impEndCol="impEndCol" :impAddParam="[POP_DATA.DO_PK, POP_DATA.PK, imp_execkey]" @onAfterImport="onAfterImport"></GwImportExcelFile>
                  </v-row>
                </v-col>
                <v-col md="8" class="pt-0" align="right" justify="space-between">
                  <v-row justify="end" class="mr-1">
										<BaseButton icon_type="add" :btn_text="$t('get_deli_request')" :disabled="btn_GetDO" @onclick="On_Click('GET_DELI_REQ')" />
                    <BaseButton icon_type="add" :btn_text="$t('pre_do')" :disabled="btn_GetDO" @onclick="On_Click('GET_IMP_RO')" />
                    <BaseButton icon_type="set" :btn_text="$t('get_ro_no')" :disabled="btn_GetDO" @onclick="On_Click('GET_RO')" />
                    <BaseButton icon_type="save" :btn_text="$t('save')" :disabled="btn_save_detail" @onclick="onClick01('save2')" />
                    <BaseButton icon_type="delete" :btn_text="$t('delete')" :disabled="btn_delete_detail" @onclick="On_Click('DELETE_DETAIL')" />
                  </v-row>
                </v-col>
              </v-row>
              <v-spacer></v-spacer>
              <v-row no-gutters>
                <v-col cols="12" class=" pt-1">
                  <DataGridView ref="grdDetail" :header="headerDetail" sel_procedure="CW_SEL_CS40011_DETAIL_NOCACHE" :filter_paras="filterPara1" upd_procedure="CW_UPD_CS40011_DETAIL" :update_paras="updatePara1" :max_height="limitHeight - 100" @is_process="isProcessing = $event" select_mode="Multiple" @row-updated="On_CheckQtyDetail" />
                </v-col>
              </v-row>
            </v-col>
          </v-row>
        </v-container>
      </v-card-actions>
    </v-card>
  </v-dialog>

  <v-dialog v-model="dlg_upload_file" max-width="500">
    <v-card>
      <v-card-title class="headline primary-gradient white--text py-2">
        <span>{{ $t("attached_file") }}</span>
        <v-spacer></v-spacer>
        <v-icon dark @click="dlg_upload_file = false">mdi-close-thick</v-icon>
      </v-card-title>
      <v-card-actions>
        <v-container fluid class="pt-0">
          <v-row no-gutters>
            <v-col cols="9" class=" pt-1">
            </v-col>
            <v-col cols="3" class=" pt-1">
              <BaseButton icon_type="save" :btn_text="$t('save')" :disabled="btn_save_file" @onclick="On_Click('SAVE_FILE')" />
            </v-col>
          </v-row>
          <v-row no-gutters>
            <v-col cols="12" class=" pt-1">
              <v-text-field clearable dense hide-details :label="$t('remark')" v-model="file_remark"></v-text-field>
            </v-col>
          </v-row>
          <v-row no-gutters>
            <v-col cols="12" class=" pt-1">
              <v-file-input chips counter multiple show-size small-chips any @change="onFilePicked"></v-file-input>
            </v-col>
          </v-row>
        </v-container>
      </v-card-actions>
    </v-card>
  </v-dialog>

  <v-dialog v-model="dlg_get_do" max-width="1000">
    <v-card>
      <v-card-title class="headline primary-gradient white--text py-2">
        <span>{{ $t("get_ro") }}</span>
        <v-spacer></v-spacer>
        <v-icon dark @click="dlg_get_do = false">mdi-close-thick</v-icon>
      </v-card-title>
      <v-card-actions>
        <v-container fluid class="pt-0">
          <v-row no-gutters>
            <v-col cols="12" class=" pt-1">
              <DataGridView ref="gridPopM" :header="headerDO1" sel_procedure="CW_SEL_CS40011_ROPOP" :filter_paras="[this.POP_DATA.DO_COMP_PK, this.POP_DATA.DO_BIZ, '', this.POP_DATA.DO_CONSIGNOR_PK, '', '', '', '', '', '', '', '', '', '', '']" :max_height="limitHeight - 400" @is_process="isProcessing = $event" @cellClick="On_Click('POPD')" />
            </v-col>
          </v-row>
          <v-row>
            <v-col cols="8" class=" pt-1">
              <b><i> {{ item_rows }}</i></b>
            </v-col>
            <v-col cols="4" class=" pt-1">
              <div class="d-flex">
                <BaseButton icon_type="set" :btn_text="$t('select')" @onclick="On_Click('SETRO')" />
              </div>
            </v-col>
          </v-row>
          <v-row no-gutters>
            <v-col cols="12" class=" pt-1">
              <DataGridView ref="gridPopD" :header="headerDO2" sel_procedure="CW_SEL_CS40011_RODPOP" :filter_paras="[ro_pk]" :max_height="limitHeight - 300" @is_process="isProcessing = $event" select_mode="Multiple" @onSelectionChanged="On_SelPopD" @row-updated="On_CheckQty" />
            </v-col>
          </v-row>
        </v-container>
      </v-card-actions>
    </v-card>
  </v-dialog>

  <confirm-dialog ref="confirmDialog" @onConfirm="On_Click('AGREE_CONFIRM')"></confirm-dialog>
  <confirm-dialog ref="refConfirmDialog1" @onConfirm="On_Click('save1')"></confirm-dialog>
  <confirm-dialog ref="refConfirmDialog2" @onConfirm="On_Click('save2')"></confirm-dialog>
  <confirm-dialog ref="refConfirmDialog3" @onConfirm="On_Click('confirm1')"></confirm-dialog>
  <alert-dialog ref="alertDialog"></alert-dialog>
  <dynamic-dialog ref="dlg_pop" :companyPK="Number(sel_Company)" :header="dynamicHeader" :codeLabel="codeLabel" :nameLabel="nameLabel" :dialogTitle="dialogTitle" :procedure="procedure" :moreParas="moreParas" :autoSearch="autoSearch" @returnData="CallBack_DLG"></dynamic-dialog>
  <partner-dialog ref="partnerDialog" @callBackData="handleReturnedPartner" />
  <partner-confirm-dialog ref="refPartnerConfirmDialog" @callBackData="callBackData" />
  <free-item-dialog ref="refRoStocktemDialog" @callBackData="callBackROStockItem" />
  <PreImpDO ref="refPreImpDO" @callBackData="callBackROStockItem"/>
  <upload-files-dialog ref="refFilesUploadDialog" :obj="objSend" />
  <view-d-i-dialog ref="refViewDIDialog" @callBackData="callBackDataPop03" />
	<DeliRequestDialog ref="refDeliRequestDialog" @callBackData="callBackROStockItem"/>
</v-container>
</template>


<script>
import ConfirmDialog from "@/components/dialog/ConfirmDialog";
import DynamicDialog from "@/components/dialog/DynamicDialog";
import AlertDialog from "@/components/dialog/AlertDialog";
import DatePicker from '@/components/control/DatePicker';
import PartnerDialog from "@/components/dialog/CWPartnerDialog";
import PartnerConfirmDialog from '@/components/dialog/BusPartnerConfirmDialog';
import RoStocktemDialog from '@/pages/CS/40/CS40011_POP01';
import PreImpDO from '@/pages/CS/40/CS40011_POP02';
import UploadFilesDialog from  '@/components/dialog/upload-files-dialog';
import ViewDIDialog from '@/pages/CS/40/CS40011_POP03';
import DeliRequestDialog from '@/pages/CS/40/CS40011_POP06';
export default {
  layout: "default",
  middleware: "user",
  components: {
    ConfirmDialog,
    AlertDialog,
    DynamicDialog,
    DatePicker,
    PartnerDialog,
    PartnerConfirmDialog,
    PreImpDO,
		UploadFilesDialog,
    ViewDIDialog,
    'free-item-dialog': RoStocktemDialog,
		DeliRequestDialog

  },
  data: () =>
    ({
			objSend:{
				tableName: "TLG_DO_M",
				selPro:"CW_SEL_CS40011_POP02_1",
				updPro1:"CW_UPD_CS40011_POP02_1",
				updPro2:"CW_UPD_CS40011_POP02_2"
			},
			headerDetail: [],
			headerDO1: [],
			headerDO2: [],
      impEndCol: 20,
      imp_template_file: 'report/CS/40/rpt_CS40011_imp_01.xlsx',
      imp_store_prod: 'CW_PRO_CS40011_POP00_IMP_1',
      imp_execkey: '',
      lstImpDetail: [],
      dynamicHeader: [],
      codeLabel: "",
      nameLabel: "",
      dialogTitle: "",
      procedure: "",
      moreParas: null,
      autoSearch: false,
      action_dlg: "",
      sel_Company: "",
      cbo_Company: [],

      get_today: "",
      get_do: "",
      get_di: "",
      get_picking: "",
      get_out_completion: "",

      txt_dono: "",
      txt_rono: "",
      cbo_origin: [],
      sel_origin: "",
      txt_consignor: "",
      txt_consignor_id: "",
      txt_consignor_pk: "",
      txt_blno: "",
      dt_dofr: "",
      dt_doto: "",

      dt_outplan_fr: "",
      dt_outplan_to: "",
      txt_item: "",
      txt_remark: "",

      dxg_data: [],
      p_cbo_partner: [],
      p_cbo_status: [],
      p_cbo_out_status: [],
      p_cbo_out: [],
      DLG_NEW_UPDATE: false,
      dlg_get_do: false,
      dxg_getro: [],
      dxg_detail: [],

      cbo_version: [],
      sel_version: "",

      TOP_BAR_PARAM: ["C_DO", "C_DI", "C_PICKING", "C_OUT_COMPLETION"],
      TOP_BAR_DATA: null,

      POP_PARAM: ["_rowstatus", "PK", "DO_DT", "DO_OUT_PLAN_DT", "DO_NO", "DO_CT_NO", "DO_PARTNER_TYPE", "DO_SLIP_STATUS", "DO_CONSIGNOR_ID", "DO_CONSIGNOR_NM", "DO_CONSIGNOR_PK", "DO_TRUCK_CONTAINER", "DO_ADDRESS", "DO_OUT_TYPE", "DO_CONSIGNOR_PIC", "DO_CONTACT_NO", "DO_REMARK", "DO_VERSION", "DO_COMP_PK", "DO_PK", "DO_BIZ", "OUT_STATUS", "CONSIG_PIC_PK", "STORAGE_TYPE", "TEMP", "DO_OUT_TYPE_2","STK_ADJ_FG"],
      POP_DATA: {
				PK: null,
				DO_DT: null,
				DO_OUT_PLAN_DT: null,
				DO_NO: null,
				DO_CT_NO: null,
				DO_PARTNER_TYPE: null,
				DO_SLIP_STATUS: null,
				DO_CONSIGNOR_ID: null,
				DO_CONSIGNOR_NM: null,
				DO_CONSIGNOR_PK: null,
				DO_TRUCK_CONTAINER: null,
				DO_ADDRESS: null,
				DO_OUT_TYPE: null,
				DO_CONSIGNOR_PIC: null,
				DO_CONTACT_NO: null,
				DO_REMARK: null,
				DO_VERSION: null,
				DO_COMP_PK: null,
				DO_PK: null,
				DO_BIZ: null,
				OUT_STATUS: null,
				CONSIG_PIC_PK: null,
				STORAGE_TYPE: null,
				WMS_YN: null,
				LIST_DI_NO: null,
				MADE_BY: null,
				TEMP: null,
				DO_OUT_TYPE_2: null,
				STK_ADJ_FG: null,
			},

      select_data_grid: [],

      tlg_do_m_pk: "",
      tlg_do_m_version: "",

      btn_revision: true,
      btn_save: true,
      btn_confirm: true,
      btn_cancel: true,
      btn_delete: true,
      btn_upload: true,
      btn_GetDO: true,
      btn_save_file: true,

      dlg_upload_file: false,
      file_upload: [],
      file_remark: "",

      sel_Biz: "",
      cbo_Biz: [],

      ro_pk: "0",
      item_rows: "",
      btn_save_detail: true,
      btn_delete_detail: true,
      lstStorageType: [],
			lstAdjType:[],
      lstDoOutType: [],

      isRefresh: 0,
      objClick: "",
    }),
  created() {
    this.imp_execkey = this._uniqueID();
    this.TOP_BAR_DATA = this._initArray(this.TOP_BAR_PARAM);
    this.TOP_BAR_DATA = { C_DO: 0, C_DI: 0, C_PICKING: 0, C_OUT_COMPLETION: 0 };
    this.getCompanyList();
    this.POP_DATA = this._initArray(this.POP_PARAM);
		this.initHeader()
  },
  watch: {
    sel_Company(val) {
      if (val) {
        this.getCommonCode("PARTNER_TYPE");
        this.getCommonCode("STATUS");
        this.getCommonCode("OUT_TYPE");
        this.getCommonCode("ORIGIN");
        this.getCommonCode("OUT_GOING");
        this.getCommonCode("STORAGE_TYPE");
        this.getCommonCode("DO_OUT_TYPE_2");
        this.getCommonCode("STK_ADJ_FG");
        this.getBizCenter();
      }
    },
    DLG_NEW_UPDATE(val) {
      if (val == false) {
        // if (this.action_dlg == 'SAVE' || this.action_dlg == 'DELETE' || this.action_dlg == 'CANCEL' || this.action_dlg == 'CONFIRM' || this.action_dlg == 'REVISION') {
        //   //this.On_ResetPop();
        //   this.On_TopBar();
        //   this.On_GridSearch();
        // }
        this.tlg_do_m_pk = "";
        this.$refs.grdDetail.Clear();
        this.$emit("callBackData", this.isRefresh);
      } else {
        if (!this._hasValue(this.tlg_do_m_pk)) {
          this.On_Click("NEW");
        } else {
          this.Get_VersionByDO(this.tlg_do_m_pk, this.tlg_do_m_his_pk);
        }
        // this.On_SetButton();
      }
    },
    sel_version(val) {
      if (val) {
        this.On_CrtPop(val)
      }
    },
    dlg_get_do(val) {
      if (val) {
        setTimeout(() => {
          this.$refs.gridPopD.Clear();
          this.$refs.gridPopM.Clear();
          this.item_rows = "";
        }, 100);
      }
    }

  },
  computed: {
		updatePara1(){
			return ['TLG_DO_D_HIS_PK', 'TLG_DO_D_PK', 'TLG_DO_M_PK', 'TLG_RO_M_PK', 'TLG_RO_D_PK', 'TLG_DO_M_HIS_PK', 'WEIGHT_UNIT', 'QTY', 'TOTAL_WEIGHT', 'LOT_NO', 'EXPIRE_DATE', 'MANU_DATE', 'DESCRIPTION', 'SEQ', 'TLG_DO_D_IMP_1_PK','TLG_WMS_TD_REQ_M_PK'
			// ,'TLG_WMS_TD_REQ_D_PK'
		]
		},
		filterPara1(){
			return [this.POP_DATA.PK, this.POP_DATA.DO_PK]
		},
    user() {
      return this.$store.getters["auth/user"]
    },
    limitHeight() {
      return (this.windowHeight - 370)
    },
    scroll_height() {
      return (this.windowHeight / 2) + 20
    },
    limitHeightp() {
      return (this.windowHeight - 400)
    },
    limitHeight3() {
      return (this.windowHeight - 650)
    },
    cwCommonParam() {
      return {
        ...this.$store.getters["auth/cwCommonParam"]
      }
    }
  },
  mounted() {
    this.sel_Company = this.user.TCO_COMPANY_PK;
    this.get_today = this._CurrentDate("");
  },
  methods: {
		onClick01(obj){
			switch (obj) {
				case 'save1':
				this.$refs.refConfirmDialog1.showConfirm(this.$t("do_you_want_save"));
					break;
				case 'save2':
				this.$refs.refConfirmDialog2.showConfirm(this.$t("do_you_want_save"));
					break;
				case 'confirm1':
				this.$refs.refConfirmDialog3.showConfirm(this.$t("do_you_want_confirm"));
					break;
	default:
		break;
}
		},
		initHeader(){
			this.headerDetail = [
				{ dataField: 'SEQ', caption: this.$t('seq'), allowEditing: false },
				{ dataField: 'RO_NO', caption: this.$t('ro_no'), allowEditing: false },
				{ dataField: 'RO_DATE', caption: this.$t('ro_date'), allowEditing: false, dataType: 'date' },
				{ dataField: 'CATEROGY', caption: this.$t('category'), allowEditing: false },
				{ dataField: 'ITEM_CODE', caption: this.$t('item_code'), allowEditing: false },
				{ dataField: 'ITEM_NAME', caption: this.$t('item_name'), allowEditing: false },
				{ dataField: 'UOM', caption: this.$t('unit'), allowEditing: true },
				{ dataField: 'WEIGHT_UNIT', caption: this.$t('w_count'), allowEditing: false, formatFloat: this.cwCommonParam.CW_F_NUM1 },
				{ dataField: 'QTY', caption: this.$t('count'), allowEditing: true, formatFloat: this.cwCommonParam.CW_F_NUM2, bgColor: 'yellow' , summaryType: 'sum'},
				{ dataField: 'TOTAL_WEIGHT', caption: this.$t('qty'), allowEditing: false, formatFloat: this.cwCommonParam.CW_F_NUM3 , summaryType: 'sum'},
				{ dataField: 'BALANCE', caption: this.$t('balance'), allowEditing: true, formatFloat: this.cwCommonParam.CW_F_NUM2 },
				{ dataField: 'P_SIZE', caption: this.$t('size'), allowEditing: false },
				{ dataField: 'LOT_NO', caption: this.$t('serial_no_lot_no'), allowEditing: false },
				{ dataField: 'EXPIRE_DATE', caption: this.$t('expire_date'), allowEditing: false, dataType: 'date' },
				{ dataField: 'MANU_DATE', caption: this.$t('manu_date'), allowEditing: false, dataType: 'date' },
				{ dataField: 'MEASURE_YN', caption: this.$t('measure_weight'), allowEditing: false, dataType: 'checkbox' },
				{ dataField: 'DESCRIPTION', caption: this.$t('remark'), allowEditing: true },
				{ dataField: 'TRUCK_NO_D', caption: this.$t('truck_cont_no'), allowEditing: false },
				{ dataField: 'CONS_ORDER_NO', caption: this.$t('cons_order_no'), allowEditing: false },
				{ dataField: 'CONS_ITEM_STATUS', caption: this.$t('cons_item_status'), allowEditing: false },
				{ dataField: 'TLG_DO_D_IMP_1_PK', caption: 'tlg_do_d_imp_1_pk', allowEditing: false, visible: false },
				{ dataField: 'TLG_WMS_TD_REQ_M_PK', caption: 'tlg_wms_td_req_m_pk', allowEditing: false, visible: false },
				{ dataField: 'TLG_WMS_TD_REQ_D_PK', caption: 'tlg_wms_td_req_d_pk', allowEditing: false, visible: false },
			]
			this.headerDO1 = [
				{ dataField: 'SEQ', caption: this.$t('seq'), allowEditing: false, formatFloat: '0' },
				{ dataField: 'SLIP_STATUS', caption: this.$t('status'), allowEditing: false },
				{ dataField: 'RO_NO', caption: this.$t('ro_no'), allowEditing: false },
				{ dataField: 'RO_DATE', caption: this.$t('ro_date'), allowEditing: false, dataType: 'date' },
				{ dataField: 'INCOME_PLAN_DATE', caption: this.$t('income_plan_date'), allowEditing: false, dataType: 'date' },
				{ dataField: 'PARTNER_ID', caption: this.$t('consignor_code'), allowEditing: false },
				{ dataField: 'PARTNER_NAME', caption: this.$t('consignor_name'), allowEditing: false },
				{ dataField: 'INCOME_TYPE', caption: this.$t('incoming_type'), allowEditing: false },
				{ dataField: 'INCOME_STATUS', caption: this.$t('incoming_status'), allowEditing: false },
				{ dataField: 'BL_NO', caption: this.$t('bl_no'), allowEditing: false },
				{ dataField: 'CT_NO', caption: this.$t('cn_no'), allowEditing: false },
				{ dataField: 'ORIGIN', caption: this.$t('origin'), allowEditing: false },
				{ dataField: 'ITEM_COUNT', caption: this.$t('item_count'), allowEditing: false, formatFloat: '0' },
				{ dataField: 'W_COUNT', caption: this.$t('w_count'), allowEditing: false, formatFloat: this.cwCommonParam.CW_F_NUM1 },
				{ dataField: 'P_COUNT', caption: this.$t('p_count'), allowEditing: false, formatFloat: this.cwCommonParam.CW_F_NUM2 },
				{ dataField: 'QTY', caption: this.$t('qty'), allowEditing: false, formatFloat: this.cwCommonParam.CW_F_NUM3 },
				{ dataField: 'TLG_RO_M_PK', caption: 'TLG_RO_M_PK', allowEditing: false, visible: false }
			]
			this.headerDO2 = [
				{ dataField: 'SEQ', caption: this.$t('seq'), allowEditing: false, formatFloat: '0' },
				{ dataField: 'CATEROGY', caption: this.$t('category'), allowEditing: false },
				{ dataField: 'ITEM_CODE', caption: this.$t('item_code'), allowEditing: false },
				{ dataField: 'ITEM_NAME', caption: this.$t('item_name'), allowEditing: false },
				{ dataField: 'UOM', caption: this.$t('unit'), allowEditing: false },
				{ dataField: 'WEIGHT_UNIT', caption: this.$t('w_count'), allowEditing: false, formatFloat: this.cwCommonParam.CW_F_NUM1 },
				{ dataField: 'QTY', caption: this.$t('count'), allowEditing: true, formatFloat: this.cwCommonParam.CW_F_NUM2, bgColor: 'yellow' },
				{ dataField: 'TOTAL_WEIGHT', caption: this.$t('qty'), allowEditing: false, formatFloat: this.cwCommonParam.CW_F_NUM3 },
				{ dataField: 'BALANCE', caption: this.$t('balance'), allowEditing: false, formatFloat: this.cwCommonParam.CW_F_NUM2 },
				{ dataField: 'P_SIZE', caption: this.$t('size'), allowEditing: false },
				{ dataField: 'LOT_NO', caption: this.$t('serial_no_lot_no'), allowEditing: false },
				{ dataField: 'EXPIRE_DATE', caption: this.$t('expire_date'), allowEditing: false, dataType: 'date' },
				{ dataField: 'MANUFACT_DATE', caption: this.$t('manu_date'), allowEditing: false, dataType: 'date' },
				{ dataField: 'MEASURE_YN', caption: this.$t('measure_weight'), allowEditing: false, dataType: 'checkbox' },
				{ dataField: 'LABEL_ISSUE_YN', caption: this.$t('sticker_label_issue'), allowEditing: false, dataType: 'checkbox' },
				{ dataField: 'STICK_YN', caption: this.$t('sticker_stick'), allowEditing: false, dataType: 'checkbox' },
				{ dataField: 'SETTLE_OPTION', caption: this.$t('settlement_option'), allowEditing: false }
			]
		},
    async onAfterImport(obj) {
      const dso = {
        type: "list",
        selpro: "CW_SEL_CS40011_POP00_IMP_1",
        para: [this.imp_execkey],
      };
      this.lstImpDetail = await this._dsoCall(dso, "select", false);
      if (this.lstImpDetail.length > 0) {
        for (let i = 0; i < this.lstImpDetail.length; i++) {
          let insertRow = {};
          insertRow.TLG_DO_D_HIS_PK = "";
          insertRow.TLG_DO_D_PK = "";
          insertRow.TLG_DO_M_PK = this.POP_DATA.DO_PK;
          insertRow.TLG_RO_M_PK = this.lstImpDetail[i].TLG_RO_M_PK;
          insertRow.TLG_RO_D_PK = this.lstImpDetail[i].TLG_RO_D_PK;
          insertRow.TLG_DO_M_HIS_PK = this.POP_DATA.PK;
          insertRow.SEQ = this.$refs.grdDetail.getDataSource().length + 1;
          insertRow.RO_NO = this.lstImpDetail[i].RO_NO;
          insertRow.RO_DATE = this.lstImpDetail[i].RO_DATE;
          insertRow.CATEROGY = this.lstImpDetail[i].CATEROGY;
          insertRow.ITEM_CODE = this.lstImpDetail[i].ITEM_CODE;
          insertRow.ITEM_NAME = this.lstImpDetail[i].ITEM_NAME;
          insertRow.UOM = this.lstImpDetail[i].UOM;
          insertRow.WEIGHT_UNIT = this.lstImpDetail[i].WEIGHT_UNIT;
          insertRow.QTY = this.lstImpDetail[i].QTY;
          insertRow.TOTAL_WEIGHT = this.lstImpDetail[i].TOTAL_WEIGHT;
          insertRow.P_SIZE = this.lstImpDetail[i].P_SIZE;
          insertRow.LOT_NO = this.lstImpDetail[i].LOT_NO;
          insertRow.EXPIRE_DATE = this.lstImpDetail[i].EXPIRE_DATE;
          insertRow.MANU_DATE = this.lstImpDetail[i].MANU_DATE;
          insertRow.MEASURE_YN = this.lstImpDetail[i].MEASURE_YN;
          insertRow.TLG_DO_D_IMP_1_PK = this.lstImpDetail[i].PK;
          this.$refs.grdDetail.addRowStruct(insertRow);

          if (!this._hasValue(this.POP_DATA.DO_TRUCK_CONTAINER)) {
            this.POP_DATA.DO_TRUCK_CONTAINER = this.lstImpDetail[i].DO_TRUCK_NO;
          }

        }
      }
      this.imp_execkey = this._uniqueID();
    },

    async getCompanyList() {
      const dso = {
        type: "list",
        selpro: "sys_sel_list_company",
        para: [this.user.PK]
      };
      const result = await this._dsoCall(dso, "select", false);
      if (result) {
        this.cbo_Company = result;
      }
    },
    async getBizCenter() {
      const dso = {
        type: "list",
        selpro: "LG_SEL_WMS_BIZ",
        para: [this.sel_Company],
      };

      const result = await this._dsoCall(dso, "select", false);

      if (result) {
        this.cbo_Biz = result;
      }

    },
    onUpdateRemark() {
      if (this._hasValue(this.POP_DATA.PK)) {
        this.onUpdateTruc();
      }
    },
    async onUpdateTruc() {

      const dso = {
        type: "process",
        updpro: "CW_PRO_CS40011_TRUCKNO",
        para: [this.POP_DATA.PK, this.POP_DATA.DO_TRUCK_CONTAINER, this.POP_DATA.DO_REMARK]
      };
      const result = await this._dsoCall(dso, "process", false);
      var color_msg = result[0].STATUS == 'E' ? "warning" : "success";
      this.showNotification(color_msg, this.$t(result[0].RTNMESS), "", 5000);
      this.isRefresh = 1;
      this.On_CrtPop(this.POP_DATA.PK);

    },

    On_Click(obj) {
      this.action_dlg = obj;
      switch (obj) {
        case "save1":
					this.On_Click('SAVE')
          break;
        case "save2":
					this.On_Click('SAVE_DETAIL')
          break;
        case "confirm1":
					this.On_Click('CONFIRM')
          break;
        case "CONSIGNOR":
          this.$refs.partnerDialog.dialogIsShow = true
          break;
        case "CONSIGNOR_POP":
          this.$refs.partnerDialog.dialogIsShow = true
          break;

        case "REVISION":
          //alert('Chưa làm xong click hoài!!!');
          this.On_Revision();
          break;
        case "NEW":
          //alert('Chưa làm xong click hoài!!!');
          this.On_ResetPop();
          this.btn_revision = true;
          this.btn_save = false;
          this.btn_confirm = true;
          this.btn_cancel = true;
          this.btn_delete = true;
          this.btn_upload = true;
          this.btn_GetDO = true;
          break;
        case "SAVE":
          //alert('Chưa làm xong click hoài!!!');
          if (this.On_ValtionSave() == true) {
            this.On_CrtSavePop('UI');
          }
          break;
        case "DELETE":
          //alert('Chưa làm xong click hoài!!!');
          this.On_CrtSavePop('D');
          break;
        case "CONFIRM":
          //alert('Chưa làm xong click hoài!!!');
          this.On_ConfirmCancel('CONFIRM');
          break;
        case "CANCEL":
          //alert('Chưa làm xong click hoài!!!');
          this.On_ConfirmCancel('CANCEL');
          break;
        case "ATTACHED_FILE":

          if (!this._hasValue(this.POP_DATA.DO_PK)) {
            return;
          }
          this.$refs.refFilesUploadDialog.dataGrid1 = [];
          this.$refs.refFilesUploadDialog.P_MASTER_PK = this.POP_DATA.DO_PK;
          this.$refs.refFilesUploadDialog.isApprove = (this.POP_DATA.DO_SLIP_STATUS == 3);
          this.$refs.refFilesUploadDialog.dialogIsShow = true;
          //this.dlg_upload_file = true;
          break;
        case "SAVE_FILE":
          alert('Chưa làm xong click hoài!!!');
          this.On_SaveFile();
          break;
				case "GET_DELI_REQ":
					this.$refs.refDeliRequestDialog.dataGrid1 = [];
					this.$refs.refDeliRequestDialog.dataGrid2 = [];
					this.$refs.refDeliRequestDialog.modelSearch.P_TCO_COMPANY_PK = this.POP_DATA.DO_COMP_PK;
					this.$refs.refDeliRequestDialog.modelSearch.P_TCO_BUSPLACE_PK = this.POP_DATA.DO_BIZ;
					this.$refs.refDeliRequestDialog.modelSearch.P_TCO_BUSPARTNER_PK = this.POP_DATA.DO_CONSIGNOR_PK;
					this.$refs.refDeliRequestDialog.modelSearch.P_CONSIGNOR = this.POP_DATA.DO_CONSIGNOR_NM;
					this.$refs.refDeliRequestDialog.modelSearch.P_STORAGE_TYPE = this.POP_DATA.STORAGE_TYPE;
					this.$refs.refDeliRequestDialog.POP_DATA.PK = this.POP_DATA.PK;
					this.$refs.refDeliRequestDialog.dialogIsShow = true;
          break;	

        case "GET_IMP_RO":
					this.$refs.refPreImpDO.dataGrid1 = [];
					this.$refs.refPreImpDO.dataGrid2 = [];
					this.$refs.refPreImpDO.modelSearch.P_TCO_COMPANY_PK = this.POP_DATA.DO_COMP_PK;
					this.$refs.refPreImpDO.modelSearch.P_TCO_BUSPLACE_PK = this.POP_DATA.DO_BIZ;
					this.$refs.refPreImpDO.modelSearch.P_TCO_BUSPARTNER_PK = this.POP_DATA.DO_CONSIGNOR_PK;
					this.$refs.refPreImpDO.modelSearch.P_CONSIGNOR = this.POP_DATA.DO_CONSIGNOR_NM;
					this.$refs.refPreImpDO.modelSearch.P_STORAGE_TYPE = this.POP_DATA.STORAGE_TYPE;
					this.$refs.refPreImpDO.POP_DATA.PK = this.POP_DATA.PK;
					this.$refs.refPreImpDO.dialogIsShow = true;
          break;
        case "GET_RO":
          this.$refs.refRoStocktemDialog.dataGrid1 = [];
          this.$refs.refRoStocktemDialog.dataGrid2 = [];
          this.$refs.refRoStocktemDialog.modelSearch.P_TCO_COMPANY_PK = this.POP_DATA.DO_COMP_PK;
          this.$refs.refRoStocktemDialog.modelSearch.P_TCO_BUSPLACE_PK = this.POP_DATA.DO_BIZ;
          this.$refs.refRoStocktemDialog.modelSearch.P_TCO_BUSPARTNER_PK = this.POP_DATA.DO_CONSIGNOR_PK;
          this.$refs.refRoStocktemDialog.modelSearch.P_CONSIGNOR = this.POP_DATA.DO_CONSIGNOR_NM;
          this.$refs.refRoStocktemDialog.modelSearch.P_STORAGE_TYPE = this.POP_DATA.STORAGE_TYPE;
          this.$refs.refRoStocktemDialog.dialogIsShow = true;

          break;
        case "GET_RO_OLD":
          if (this.POP_DATA.DO_CONSIGNOR_PK == '' || this.POP_DATA.DO_CONSIGNOR_PK == '0') {
            this.$refs.alertDialog.showAlert("warning", "Error", "PLS_INPUT_CONSIGNOR");
            return;
          }

          this.dlg_get_do = true;

          setTimeout(() => {
            this.$refs.gridPopD.Clear();
            this.$refs.gridPopM.loadData();
          }, 100);
          //alert('Chưa làm xong click hoài!!!');
          break;
        case "POPD":
          setTimeout(() => {
            var result = this.$refs.gridPopM.getSelectRowsData();
            if (result.length > 0) {
              this.ro_pk = result[0].PK;
              this.$refs.gridPopD.loadData();
            }
          }, 100);

          break;
        case "SETRO":
          this.On_SetDataDetail();
          break;
        case "SAVE_DETAIL":
          this.$refs.grdDetail.saveData();
          break;
        case "DELETE_DETAIL":
          this.$refs.grdDetail.deleteRows();
          break;
        case "SYNC_DATA":

          this.select_data_grid = this.$refs.grid_data.getSelectRowsData();
          this.isRefresh = 0;
          if (this.select_data_grid.length == 0) {
            this.$refs.alertDialog.showAlert("warning", "Error", "PLS_CHOOSE_ONE_DO_TO_SYNC");
            return;
          }
          var list_do = this.select_data_grid;

          // list_do.forEach(item => {
          //   this.On_SyncData(item.PK)
          // });
          this.On_SyncData(list_do[0].PK)

          break;
        case "CONSIGNOR_PIC":
          if (this.POP_DATA.DO_CONSIGNOR_PK == "") {
            this.$refs.alertDialog.showAlert("warning", "Error", "PLS_SELECT_CONSIGNOR_FIRST");
            return;
          }
          this.$refs.refPartnerConfirmDialog.P_TCO_BUSPARTNER_PK = this.POP_DATA.DO_CONSIGNOR_PK;
          this.$refs.refPartnerConfirmDialog.P_BUSPARTNER_NM = this.POP_DATA.DO_CONSIGNOR_NM;
          this.$refs.refPartnerConfirmDialog.dialogIsShow = true;
          break;
        case 'MAKE_DI':
          if (!this._hasValue(this.POP_DATA.DO_PK)) {
            return;
          }
          this.objClick = "MAKE_DI";
          this.$refs.confirmDialog.showConfirm(this.$t("do_you_want_make_di"));
          break;
				case 'MAKE_DI2':
          if (!this._hasValue(this.POP_DATA.DO_PK)) {
            return;
          }
          this.objClick = "MAKE_DI2";
          this.$refs.confirmDialog.showConfirm(this.$t("do_you_want_make_di"));
          break;	
        case "VIEW_DI":

          if (!this._hasValue(this.POP_DATA.DO_PK)) {
            return;
          }
          this.$refs.refViewDIDialog.P_MASTER_PK = this.POP_DATA.DO_PK;
          this.$refs.refViewDIDialog.isApprove = (this.POP_DATA.DO_SLIP_STATUS == 3);
          this.$refs.refViewDIDialog.dialogIsShow = true;
          //this.dlg_upload_file = true;
          break;
        case "PRINT":
          this.select_data_grid2 = this.$refs.grid_data.getSelectRowsData();
          if (this.select_data_grid2.length == 0) {
            this.$refs.alertDialog.showAlert("warning", "Error", "PLS_CHOOSE_ONE_DO_TO_PRINT");
            return;
          }
          // if (this.select_data_grid2[0].OUT_STATUS != "COMPLETE")
          // {
          //   return;
          // }      
          this.onReport(this.select_data_grid2[0].PK, this.select_data_grid2[0].TCO_COMPANY_PK)
          break;
        case "PRINT2":
          this.onReport(this.POP_DATA.PK, this.POP_DATA.DO_COMP_PK)
          break;
        case 'AGREE_CONFIRM':
          switch (this.objClick) {
            case "MAKE_DI":
              this.onMakeDI();
              break;
							case "MAKE_DI2":
              this.onMakeDI2();
              break;	
          }
          break;
      }
    },
    async getCommonCode(obj) {
      let Param = [];
      switch (obj) {
        case "PARTNER_TYPE":
          this.Param = "CODC0010";
          break;
        case "ORIGIN":
          this.Param = "LGCM0210";
          break;
        case "STATUS":
          this.Param = "CS0004";
          break;
        case "OUT_TYPE":
          this.Param = "CS0002";
          break;
        case "OUT_GOING":
          this.Param = "CS0001";
          break;
        case "STORAGE_TYPE":
          this.Param = "LGIN0220";
          break;
        case "DO_OUT_TYPE_2":
          this.Param = "CS0044";
          break;
        case "STK_ADJ_FG":
          this.Param = "CS96011";
          break;

      }
      const result = await this._getCommonCode(this.Param, this.sel_Company);
      let para = { CODE: "", NAME: this.$t('select_all') };
      if (result.length > 0) {
        switch (obj) {
          case "PARTNER_TYPE":
            this.p_cbo_partner = [...result];
            var push_result = result;
            break;
          case "ORIGIN":
            //var push_result = result;
            //    push_result.push(para);
            this.cbo_origin = result;
            //this.sel_origin = 'ALL'; 
            break;
          case "STATUS":
            this.p_cbo_status = [...result];
            break;
          case "OUT_TYPE":
            this.p_cbo_out = [...result];

            break;
          case "OUT_GOING":
            this.p_cbo_out_status = result;
            break;
          case "STORAGE_TYPE":
            this.lstStorageType = result;
            this.$refs.refRoStocktemDialog.dataList.lstStorageType = [...result];
            break;
          case "DO_OUT_TYPE_2":
            this.lstDoOutType = result;
            break;
          case "STK_ADJ_FG":
            this.lstAdjType = result;
            break;
        }
      }
    },
    CallBack_DLG() {

    },
    handleReturnedPartner(data) {
      switch (this.action_dlg) {
        case "CONSIGNOR":
          this.txt_consignor_pk = `${data.PK}`;
          this.txt_consignor_id = `${data.PARTNER_ID}`;
          this.txt_consignor = `${data.PARTNER_ID} - ${data.PARTNER_NAME}`;
          this.sel_partner = `${data.PARTNER_TYPE}`;
          break;
        case "CONSIGNOR_POP":
          this.POP_DATA.DO_CONSIGNOR_PK = `${data.PK}`;
          this.POP_DATA.DO_CONSIGNOR_ID = `${data.PARTNER_ID}`;
          this.POP_DATA.DO_CONSIGNOR_NM = `${data.PARTNER_ID} - ${data.PARTNER_NAME}`;
          this.POP_DATA.DO_ADDRESS = `${data.ADDR1}`;
          this.POP_DATA.DO_PARTNER_TYPE = `${data.PARTNER_TYPE}`;

          this.POP_DATA.CONSIG_PIC_PK = data.TCO_BUSPARTNER_CONFIRM_PK;
          this.POP_DATA.DO_CONSIGNOR_PIC = data.TCO_BUSPARTNER_CONFIRM_NAME;
          break;
      }

    },

    async On_GridSearch() {
      this.$refs.grid_data.loadData();
      /*this.sp = "CW_SEL_CS40011_01";  
      const dso = 
      { 
type: 'grid',  
selpro: this.sp, 
para: [this.sel_Company, this.txt_dono, this.txt_rono, this.sel_origin, this.txt_consignor, 
 this.txt_consignor_pk, this.sel_partner, this.dt_dofr, this.dt_doto, this.txt_blno, 
 this.sel_outgoing, this.sel_status, this.dt_outplan_fr, this.dt_outplan_to, this.txt_item, this.txt_remark]
      };
      const result = await this._dsoCall(dso, 'select', false) ; 
      if(result) 
      	{  
this.dxg_data = result;    
      	}  */
    },
    On_SelGridSearch(e) {
      /*if(e.rowType == 'data')
      { 
this.select_data_grid = e.data; 
      }*/
    },
    async Get_VersionByDO(p_tlg_do_m_pk, p_tlg_do_m_his_pk) {
      //this.On_ResetPop(); 
      this.cbo_version = [];
      this.sel_version = ""
      const dso = {
        type: "list",
        selpro: "CW_PRO_CS40011_VER_NOCACHE",
        para: [this.sel_Company, p_tlg_do_m_pk, p_tlg_do_m_his_pk]
      };
      const result = await this._dsoCall(dso, "select", false);
      if (result) {
        this.cbo_version = result;
        this.sel_version = p_tlg_do_m_his_pk;

      } else {
        this.cbo_version = [];
        this.sel_version = ""
      }
    },
    async On_CrtPop(p_tlg_do_m_his_pk) {
      await this._clearCache("N");
      var sp = "CW_SEL_CS40011_DO_NOCACHE";
      var param = [p_tlg_do_m_his_pk];
      const dso = {
        type: 'control',
        selpro: sp,
        para: param
      }
      const result = await this._dsoCall(dso, 'select', false)
      if (result) {
        this.POP_DATA = result;
      }
      this.$refs.grdDetail.loadData();
      this.On_SetButton();
    },
    async On_CrtSavePop(obj) {
      var p_action = this.POP_DATA.PK != "" ? 'U' : 'I';
      this.POP_DATA._rowstatus = (obj != "D") ? p_action : "D";
      const dso = {
        type: 'control',
        selpro: 'CW_SEL_CS40011_DO_NOCACHE',
        updpro: 'CW_UPD_CS40011_DO',
        para: [this.POP_DATA.PK],
        elname: this.POP_PARAM,
        data: this.POP_DATA
      }
      const result = await this._dsoCall(dso, 'update', true);
      if (result) {
        this.isRefresh = 1;
        if (obj == 'D') {
          //this.DLG_NEW_UPDATE = false;
        } else {
          this.POP_DATA = result;
          this.$refs.grdDetail.saveData();
        }
      }

      this.On_SetButton();
    },

    On_ResetPop() {
      this.POP_DATA = this._initArray(this.POP_PARAM);
			let biz01 = null
			if(this.cbo_Biz.length>0) biz01 = this.cbo_Biz[0].PK
      var reset = {
        _rowstatus: "I",
        PK: "",
        DO_DT: this._CurrentDate(""),
        DO_OUT_PLAN_DT: "",
        DO_NO: "",
        DO_CT_NO: "",
        DO_PARTNER_TYPE: "",
        DO_SLIP_STATUS: "1",
        DO_CONSIGNOR_ID: "",
        DO_CONSIGNOR_NM: "",
        DO_CONSIGNOR_PK: "",
        DO_TRUCK_CONTAINER: "",
        DO_ADDRESS: "",
        DO_OUT_TYPE: "01",
        DO_CONSIGNOR_PIC: this.user.USER_NAME,
        DO_CONTACT_NO: "",
        DO_REMARK: "",
        DO_VERSION: "",
        DO_COMP_PK: this.sel_Company,
        DO_PK: "",
        DO_BIZ: biz01,
        OUT_STATUS: "WAITING",
        CONSIG_PIC_PK: "",
        STORAGE_TYPE: "MAN",//this.lstStorageType[0]["CODE"],
        WMS_YN: "N",
        TEMP: "",
        DO_OUT_TYPE_2: "O01"//this.lstDoOutType[0]["CODE"],
      };
      this.POP_DATA = reset;
      this.dxg_detail = [];
      this.tlg_do_m_pk = "";
      this.tlg_do_m_version = "";
      this.tlg_do_m_his_pk = "";
      this.cbo_version = [];
      this.sel_version = "";
      setTimeout(() => {
        this.$refs.grdDetail.Clear();
      }, 100);

      this.On_SetButton();
    },
    On_ValtionSave() {
      if (this.POP_DATA.DO_CONSIGNOR_PK == '' || this.POP_DATA.DO_CONSIGNOR_PK == '0') {
        this.$refs.alertDialog.showAlert("warning", "Error", "PLS_INPUT_CONSIGNOR");
        return false;
      }
      if (this.POP_DATA.DO_DT == '') {
        this.$refs.alertDialog.showAlert("warning", "Error", "PLS_INPUT_DO_DATE");
        return false;
      }
      // if (this.POP_DATA.DO_TRUCK_CONTAINER == '') {
      //   this.$refs.alertDialog.showAlert("warning", "Error", "PLS_INPUT_DO_TRUCK_CONTAINER");
      //   return false;
      // }
      if (this.POP_DATA.DO_CONSIGNOR_PIC == '') {
        this.$refs.alertDialog.showAlert("warning", "Error", "PLS_INPUT_DO_CONSIGNOR_PIC");
        return false;
      }
      if (this.POP_DATA.DO_CONTACT_NO == '') {
        this.$refs.alertDialog.showAlert("warning", "Error", "PLS_INPUT_DO_CONTACT_NO");
        return false;
      }
      return true;
    },
    async On_ConfirmCancel(obj) {
      // this.select_data_grid = this.$refs.grdDetail.getDataSource();
      // if (this.select_data_grid.length == 0) {
      //   this.$refs.alertDialog.showAlert("warning", "Error", "PLS_INPUT_DO_DETAIL_FIRST");
      //   return;
      // }

      var p_confirm_yn = '';
      switch (obj) {
        case "CONFIRM":
          p_confirm_yn = 'Y';
          break;
        case "CANCEL":
          p_confirm_yn = 'N';
          break;
      }

      const dso = {
        type: "process",
        updpro: "CW_PRO_CS40011_CFM_DO",
        para: [this.sel_Company, this.POP_DATA.PK, p_confirm_yn]
      };
      const result = await this._dsoCall(dso, "process", false);
      var color_msg = result[0].STATUS == 'E' ? "warning" : "success";
      this.showNotification(color_msg, this.$t(result[0].ERROR_ID) + ": " + result[0].ERROR_NAME, "", 5000);
      this.isRefresh = 1;
      this.On_CrtPop(this.POP_DATA.PK);
    },
    async On_Revision(obj) {
      const dso = {
        type: "process",
        updpro: "CW_PRO_CS40011_RVS_DO",
        para: [this.sel_Company, this.POP_DATA.PK, this.POP_DATA.DO_PK]
      };
      const result = await this._dsoCall(dso, "process", false);
      var color_msg = result[0].STATUS == 'E' ? "warning" : "success";
      this.showNotification(color_msg, this.$t(result[0].ERROR_ID) + ": " + result[0].ERROR_NAME, "", 5000);
      if (result[0].REVISION > 1) {
        this.Get_VersionByDO(result[0].DO_PK, result[0].DO_HIS_PK);
      }
    },
    On_SetButton() {
      switch (this.POP_DATA.DO_SLIP_STATUS) {
        case "1":
          this.btn_revision = true;
          this.btn_save = false;
          this.btn_confirm = false;
          this.btn_cancel = true;
          this.btn_delete = false;
          this.btn_upload = false;
          this.btn_GetDO = false;
          this.btn_save_file = false;
          this.btn_save_detail = false;
          this.btn_delete_detail = false;

          if (this.POP_DATA.PK == "0") {
            this.btn_revision = true;
            this.btn_save = false;
            this.btn_confirm = true;
            this.btn_cancel = true;
            this.btn_delete = true;
            this.btn_upload = true;
            this.btn_GetDO = true;
            this.btn_save_file = true;
            this.btn_save_detail = true;
            this.btn_delete_detail = true;
          }
          break;
        case "2":
          this.btn_revision = true;
          this.btn_save = false;
          this.btn_confirm = false;
          this.btn_cancel = true;
          this.btn_delete = false;
          this.btn_upload = false;
          this.btn_GetDO = false;
          this.btn_save_file = false;
          this.btn_save_detail = false;
          this.btn_delete_detail = false;
          break;
        case "3":
          this.btn_revision = false;
          this.btn_save = true;
          this.btn_confirm = true;
          this.btn_cancel = false;
          this.btn_delete = true;
          this.btn_upload = false;
          this.btn_GetDO = true;
          this.btn_save_file = true;
          this.btn_save_detail = true;
          this.btn_delete_detail = true;
          break;
        case "4":
          this.btn_revision = true;
          this.btn_save = false;
          this.btn_confirm = false;
          this.btn_cancel = true;
          this.btn_delete = false;
          this.btn_upload = false;
          this.btn_GetDO = false;
          this.btn_save_file = false;
          this.btn_save_detail = false;
          this.btn_delete_detail = false;
          break;
      }
      //alert(this.action_dlg)
    },
    On_SaveFile() {
    },
    onFilePicked(file) {
      var reader = new FileReader();
      reader.readAsDataURL(file[0])
      reader.onload = (e) => {
      };
    },
    On_SelPopD() {
      this.item_rows = (this.$refs.gridPopD.getSelectRowsData().length) + "  " + this.$t("row(s)");

    },
    On_SetDataDetail() {
      var objData = this.$refs.gridPopD.getSelectRowsData();
      var objDataDetail = this.$refs.grdDetail.getDataSource();

      objData.forEach((item) => {
        var p_status = "I";
        objDataDetail.forEach((row) => {
          if (item.TLG_RO_M_PK == row.TLG_RO_M_PK && item.PK == row.TLG_RO_D_PK && item.LOT_NO == row.LOT_NO && item.EXPIRE_DATE == row.EXPIRE_DATE) {
            p_status = "U";
            row.QTY = item.QTY;
            row.BALANCE = item.QTY;
            row._rowstatus = 'u';
          }
        });
        if (p_status == 'I') {

          let insertRow = {};
          insertRow.TLG_DO_D_HIS_PK = "";
          insertRow.TLG_DO_D_PK = "";
          insertRow.TLG_DO_M_PK = this.POP_DATA.DO_PK;
          insertRow.TLG_RO_M_PK = item.TLG_RO_M_PK;
          insertRow.TLG_RO_D_PK = item.PK;
          insertRow.TLG_DO_M_HIS_PK = this.POP_DATA.PK;
          insertRow.SEQ = this.$refs.grdDetail.getDataSource().length + 1;
          insertRow.RO_NO = item.RO_NO;
          insertRow.RO_DATE = item.RO_DATE;
          insertRow.CATEROGY = item.CATEROGY;
          insertRow.ITEM_CODE = item.ITEM_CODE;
          insertRow.ITEM_NAME = item.ITEM_NAME;
          insertRow.UOM = item.UOM;
          insertRow.WEIGHT_UNIT = item.WEIGHT_UNIT;
          insertRow.QTY = item.QTY;
          insertRow.TOTAL_WEIGHT = item.TOTAL_WEIGHT;
          insertRow.P_SIZE = item.P_SIZE;
          insertRow.LOT_NO = item.LOT_NO;
          insertRow.EXPIRE_DATE = item.EXPIRE_DATE;
          insertRow.MANU_DATE = item.MANUFACT_DATE;
          insertRow.MEASURE_YN = item.MEASURE_YN;
          this.$refs.grdDetail.addRowStruct(insertRow);
        }
      });
      this.On_Click("SAVE_DETAIL");
      this.dlg_get_do = false;

    },

    callBackROStockItem(objData) {
      if (objData) {
        var objDataDetail = this.$refs.grdDetail.getDataSource();
        objData.forEach(item => {
          var p_status = "I";
          objDataDetail.forEach((row) => {
            if (item.TLG_RO_M_PK == row.TLG_RO_M_PK && item.TLG_RO_D_PK == row.TLG_RO_D_PK && item.LOT_NO == row.LOT_NO && item.EXPIRE_DATE == row.EXPIRE_DATE) {
              p_status = "U"
              row.QTY = parseInt(row.QTY) + parseInt(item.P_COUNT)
							row.TOTAL_WEIGHT = row.QTY * row.WEIGHT_UNIT
              row.BALANCE = parseInt(row.BALANCE) + parseInt(item.QTY)
							if(row._rowstatus != "i") row._rowstatus = 'u'
            }
          });
          if (p_status == 'I') {
            let insertRow = {};
            insertRow.TLG_DO_D_HIS_PK = "";
            insertRow.TLG_DO_D_PK = "";
            insertRow.TLG_DO_M_PK = this.POP_DATA.DO_PK;
            insertRow.TLG_RO_M_PK = item.TLG_RO_M_PK;
            insertRow.TLG_RO_D_PK = item.TLG_RO_D_PK;
            insertRow.TLG_DO_M_HIS_PK = this.POP_DATA.PK;
            insertRow.SEQ = this.$refs.grdDetail.getDataSource().length + 1;
            insertRow.RO_NO = item.RO_NO;
            insertRow.RO_DATE = item.RO_DATE;
            insertRow.CATEROGY = item.CATEROGY;
            insertRow.ITEM_CODE = item.ITEM_CODE;
            insertRow.ITEM_NAME = item.ITEM_NAME;
            insertRow.UOM = item.UOM;
            insertRow.WEIGHT_UNIT = item.W_COUNT;
            insertRow.QTY = item.P_COUNT;
            insertRow.TOTAL_WEIGHT = item.QTY;
            insertRow.P_SIZE = item.P_SIZE;
            insertRow.LOT_NO = item.LOT_NO;
            insertRow.EXPIRE_DATE = item.EXPIRE_DATE;
            insertRow.MANU_DATE = item.MANUFACT_DATE;
            insertRow.MEASURE_YN = item.MEASURE_YN;
            insertRow.CUR_QTY = item.P_COUNT;
            insertRow.BALANCE = 0;
            insertRow.TRUCK_NO_D = item.TRUCK_NO_D;
            insertRow.CONS_ORDER_NO = item.CONS_ORDER_NO;
            insertRow.CONS_ITEM_STATUS = item.CONS_ITEM_STATUS;
            insertRow.TLG_DO_D_IMP_1_PK = item.TLG_DO_D_IMP_1_PK?item.TLG_DO_D_IMP_1_PK:null;
            insertRow.TLG_WMS_TD_REQ_D_PK = item.TLG_WMS_TD_REQ_D_PK?item.TLG_WMS_TD_REQ_D_PK:null;
            insertRow.TLG_WMS_TD_REQ_M_PK = item.TLG_WMS_TD_REQ_M_PK?item.TLG_WMS_TD_REQ_M_PK:null;
            this.$refs.grdDetail.addRowStruct(insertRow);

            if (!this._hasValue(this.POP_DATA.TEMP)) {
              if (this._hasValue(item.TEMP)) {
                this.POP_DATA.TEMP = item.TEMP;
              }
            }

          }

        });
      }
    },

    async On_SyncData(P_PK) {
      const dso = {
        type: "process",
        updpro: "CW_DO_SYNC",
        para: [P_PK]
      };
      const result = await this._dsoCall(dso, "process", false);
      if (result) {
        this.showNotification("success", "Information", this.$t("success"));
        this.$refs.grid_data.loadData();
      }
    },
    On_CheckQty(e) {
      var item = e.data;
      if (e.data.QTY > e.data.BALANCE) {
        this.$refs.alertDialog.showAlert("warning", "Error", "QTY_GREATER_THAN_BALANCE_QTY");
        e.data.QTY = e.data.BALANCE;
      }
    },
    On_CheckQtyDetail(e) {
      let bal_qty = e.data.BALANCE + e.data.CUR_QTY;
      if (e.data.QTY > bal_qty) {
        this.$refs.alertDialog.showAlert("warning", "Error", "CAN_NOT_ADJUST_PLUS_QTY");
        e.data.QTY = e.data.CUR_QTY;
      }

      if (e.data.QTY < Number(e.data.DI_QTY)) {
        this.$refs.alertDialog.showAlert("warning", "Error", "CAN_NOT_ADJUST_MINUS_QTY");
        e.data.QTY = e.data.CUR_QTY;
      }
			e.data.TOTAL_WEIGHT = e.data.QTY * e.data.WEIGHT_UNIT
    },
    callBackData(item) {
      if (item) {
        this.POP_DATA.CONSIG_PIC_PK = item.PK;
        this.POP_DATA.DO_CONSIGNOR_PIC = item.CONFIRM_NAME;
      }
    },

    callBackDataPop03(obj) {
      if (obj == 1) {
        this.On_CrtPop(this.POP_DATA.PK);
      }
    },

    async onMakeDI(obj) {
      const dso = {
        type: "process",
        updpro: "CW_PRO_CS40011_DI_01",
        para: [this.POP_DATA.DO_PK]
      };
      const result = await this._dsoCall(dso, "process", false);
      var color_msg = result[0].STATUSCODE == 'Y' ? "warning" : "success";
      this.showNotification(color_msg, this.$t(result[0].ERROR_ID) + ": " + result[0].ERROR_NAME, "", 5000);
      this.On_CrtPop(this.POP_DATA.PK);
    },

		async onMakeDI2(obj) {
      const dso = {
        type: "process",
        updpro: "CW_PRO_CS40011_DI_02",
        para: [this.POP_DATA.DO_PK]
      };
      const result = await this._dsoCall(dso, "process", false);
      var color_msg = result[0].STATUSCODE == 'Y' ? "warning" : "success";
      this.showNotification(color_msg, this.$t(result[0].ERROR_ID) + ": " + result[0].ERROR_NAME, "", 5000);
      this.On_CrtPop(this.POP_DATA.PK);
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
          report_path = "report/CS/40/rpt_CS40011_01.xlsx";
          report_name = "rpt_CS40011_01." + report_name_ext;

          excel = [
            //sheet1
            {
              sheet: 1,
              insertRange: [{ range: "A1:Z3", proc: "CW_RPT_BUSPLACE_INFO", params: [this.POP_DATA.DO_BIZ] }, //header
                { range: "A4:Z25", proc: "CW_RPT_CS40011_01_1", params: [...p_param] }, //master
              ],
              insertRows: [{ startRow: 17, proc: "CW_RPT_CS40011_01_2", params: [...p_param], stringColumns: ["ITEM_CODE", "ITEM_NAME"], }],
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
