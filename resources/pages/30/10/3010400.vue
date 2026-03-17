<template>
<v-container fluid v-resize="onResize">
  <v-row dense>
      <v-col md="3" :class="!isShowLeft ? 'd-none' : null">
        <v-card class="mb-2 pa-2">
          <v-row dense>
            <v-col md="5">
              <BaseDatePicker v-model="modelSearch.FROM_DATE" :label="$t('from_date')" pretoday="7"/>
            </v-col>
            <v-col md="5">
              <BaseDatePicker v-model="modelSearch.TO_DATE" :label="$t('to_date')" today/>
            </v-col>
            <v-col md="2" class="d-flex justify-center">
              <BaseButton btn_type="icon" icon_type="search" @onclick="onAction('search')" />
            </v-col>
            <v-col md="12">
              <BaseInput :label="$t('slip_no')" v-model="modelSearch.SLIP_NO" />
            </v-col>
            <v-col md="12">
              <BaseInput :label="$t('po_no')" v-model="modelSearch.PO_NO" />
            </v-col>
            <v-col md="12">
              <BaseInput :label="$t('partner')" v-model="modelSearch.PARTNER" />
            </v-col>
            <v-col md="5">
              <BaseInput :label="$t('item')" v-model="modelSearch.ITEM" />
            </v-col>
            <v-col md="4">
              <BaseSelect :label="$t('status')" v-model="modelSearch.STATUS" :lstData="dataSearchList.statusList" item-text="NM" item-value="CD" :text_all="$t('all')"/>
            </v-col>
            <v-col md="3" class="d-flex justify-center align-end">
              <BaseCheckbox :label="$t('user_yn')" true-value="Y" false-value="N" v-model="modelSearch.EMP_YN" />
            </v-col>
          </v-row>
          <v-row dense>
            <v-col cols="12">
              <DataGridView
                ref="grdSearch"
                select_mode="Single"
                :max_height="grdSearchHeight"
                :header="headerList.grdSearch"
                sel_procedure="LG_SEL_3010400_NOCACHE"
                :filter_paras="[
                  modelSearch.TCO_COMPANY_PK,
                  modelSearch.FROM_DATE,
                  modelSearch.TO_DATE,
                  modelSearch.SLIP_NO,
                  modelSearch.PO_NO ,
                  modelSearch.PARTNER,
                  modelSearch.ITEM,
                  modelSearch.STATUS,
                  modelSearch.EMP_PK,
                  modelSearch.EMP_YN
                ]"
                @cellClick="onAction('grdSearchClick')"
              />
            </v-col>
          </v-row>
        </v-card>
      </v-col>
      <v-col :md="isShowLeft ? 9 : 12">
        <v-card class="mb-2 pa-2">
          <v-row dense>
            <v-col md="1" class="d-flex justify-center">
              <BaseButton btn_type="icon" :icon_type="this.isShowLeft ? 'left' : 'right'" :btn_text="$t(this.isShowLeft ? 'hide' : 'show')" @onclick="isShowLeft = !isShowLeft" />
            </v-col>
            <v-col md="3">
              <BaseInput readonly :label="$t('po_no')" v-model="modelInvoice.PO_NO" :placeholder="$t('double_click_to_get_data')" @dblClick="onAction('popPONo')">
                <template v-slot:append>
                  <div class="d-flex">
                    <BaseIcon icon_size icon_type="reset" @click="onAction('resetPONo')" class="mr-2"/>
                    <BaseIcon icon_size icon_type="popup" @click="onAction('popPONo')"/>
                  </div>
                </template>
              </BaseInput>
            </v-col>
            <v-col md="4">
              <BaseInput readonly :label="$t('supplier')" v-model="modelInvoice.PARTNER_NAME" />
            </v-col>
            <v-col md="4">
              <BaseInput readonly :label="$t('item')" v-model="modelInvoice.ITEM_NAME" />
            </v-col>
          </v-row>
        </v-card>
        <v-card class="mb-2 pa-2" v-show="modelInvoice.PO_NO">
          <v-row dense class="d-flex">
            <v-col md="12" class="d-flex justify-start">
              <v-slide-group show-arrows mandatory>
                <v-slide-item v-for="invoice in dataInvoiceList.invoiceList" :key="invoice.PK" :value="invoice.PK" v-slot="{ active, toggle }">
                  <v-btn depressed small class="mr-1" :color="active ? currentTheme : ''" :class="active ? modelInvoice.PK ? currentTextColor : 'success' : ''" @click="toggle">{{ invoice.NAME }}</v-btn>
                </v-slide-item>
                <!-- <BaseButton btn_type="icon" icon_type="add" :btn_text="$t('add_invoice')" @onclick="onAction('addInvoice')" /> -->
              </v-slide-group>
            </v-col>
          </v-row>
          <v-row dense>
            <v-col md="2">
              <BaseInput readonly :label="$t('slip_no')" v-model="modelInvoice.SLIP_NO" />
            </v-col>
            <v-col md="2">
              <BaseDatePicker today :label="$t('date')" v-model="modelInvoice.SLIP_DATE"/>
            </v-col>
            <v-col md="2">
              <BaseSelect :label="$t('origin')" v-model="modelInvoice.ORIGIN" :lstData="dataInvoiceList.originList" item-text="NAME" item-value="CODE" :text_all="$t('none')"/>
            </v-col>
            <v-col md="2">
            </v-col>
            <v-col md="2" class="d-flex justify-center align-end">
              <b class="red--text">{{ modelInvoice.STATUS_NAME }}</b>
            </v-col>
            <v-col md="2" class="d-flex justify-end">
              <BaseButton btn_type="icon" icon_type="save" @onclick="onAction('saveInvoice')" :disabled="modelInvoice.STATUS == 3" />
              <BaseButton btn_type="icon" icon_type="approve" @onclick="onAction('approveInvoice')" :disabled="!modelInvoice.PK || modelInvoice.STATUS == 3"/>
              <BaseButton btn_type="icon" icon_type="cancel" @onclick="onAction('cancelInvoice')" :disabled="modelInvoice.STATUS != 3" />
              <BaseButton btn_type="icon" icon_type="delete" @onclick="onAction('deleteInvoice')" :disabled="!modelInvoice.PK || modelInvoice.STATUS == 3"/>
            </v-col>
          </v-row>
          <v-row dense>
            <v-col md="2">
              <BaseInput readonly number precision="2" :label="$t('total_total_gross')" v-model="modelPacking.TOTAL_GROSS_QTY" />
            </v-col>
            <v-col md="2">
              <BaseInput readonly number precision="2" :label="$t('total_total_tare')" v-model="modelPacking.TOTAL_TARE_QTY" />
            </v-col>
            <v-col md="2">
              <BaseInput readonly number precision="2" :label="$t('total_total_net')" v-model="modelPacking.TOTAL_NET_QTY" />
            </v-col>
            <v-col md="2">
              <BaseInput readonly number precision="2" :label="$t('total_number_of_bales')" v-model="modelPacking.TOTAL_BALES_QTY" />
            </v-col>
            <v-col md="4" class="d-flex justify-end">
              <BaseButton btn_type="icon" btn_text="Common Code: LGCM0340 - 1" icon_type="info" />
            </v-col>
          </v-row>
          <v-row dense>
            <v-col md="12">
              <DataGridView
                ref="grdInvoice"
                :max_height="219"
                :header="headerList.grdInvoice"
                sel_procedure="LG_SEL_3010400_1_2_NOCACHE"
                upd_procedure="LG_UPD_3010400_1_2"
                :filter_paras="[modelInvoice.PK]"
                :update_paras="[
                  'PK',
                  'TLG_PO_DOC_M_PK',
                  'DOC_TYPE',
                  'DOC_TYPE_NAME',
                  'DOC_ID',
                  'DESCRIPTION',
                ]"
                @setDataSource="onAfterLoadInvoice"
                @cellDblClick="cellDblClickInvoice"
              />
            </v-col>
          </v-row>
        </v-card>
        <v-card class="mb-2 pa-2" v-show="modelInvoice.PK">
          <v-row dense>
            <v-col md="12" class="d-flex justify-start">
              <v-slide-group show-arrows mandatory v-model="dataPackingList._packingSelected">
                <v-slide-item v-for="packing in dataPackingList.packingList" :key="packing.PK" :value="packing.PK" v-slot="{ active, toggle }">
                  <v-btn depressed small class="mr-3" :color="active ? currentTheme : ''" :class="active ? modelPacking.PK ? currentTextColor : 'success' : ''" @click="toggle">{{ packing.NAME }}</v-btn>
                </v-slide-item>
                <BaseButton v-show="modelPacking.PK" btn_type="icon" icon_type="add" :btn_text="$t('add_packing')" @onclick="onAction('addPacking')" />
              </v-slide-group>
            </v-col>
          </v-row>
          <v-row dense>
            <v-col md="4">
              <BaseDatePicker today :label="$t('date')" v-model="modelPacking.PACKING_DATE"/>
            </v-col>
            <v-col md="4">
              <GwImportExcelFile
                :label="$t('import_detail')"
                :outlined="false"
                :impTempFile="importPackingDetail.templateFile"
                :impProc="importPackingDetail.prod"
                :impStartRow="5"
                :impEndCol="7"
                :impAddParam="[modelInvoice.PK, modelPacking.PACKING_DATE, importPackingDetail.execKey]"
                impConfigRowCall="250"
                @onAfterImport="onAfterImport"/>
            </v-col>
            <v-col md="2" class="d-flex justify-center align-end">
              <b class="red--text">{{ modelPacking.STATUS_NAME }}</b>
            </v-col>
            <v-col md="2" class="d-flex justify-end">
              <BaseButton btn_type="icon" icon_type="popup" :btn_text="$t('get_bale')" @onclick="onAction('popGetBale')" :disabled="!modelPacking.PK || modelPacking.STATUS == 3" />
              <v-spacer/>
              <BaseButton btn_type="icon" icon_type="save" @onclick="onAction('savePacking')" :disabled="modelPacking.STATUS == 3" />
              <BaseButton btn_type="icon" icon_type="approve" @onclick="onAction('approvePacking')" :disabled="!modelPacking.PK || modelPacking.STATUS == 3"/>
              <BaseButton btn_type="icon" icon_type="cancel" @onclick="onAction('cancelPacking')" :disabled="modelPacking.STATUS != 3" />
              <BaseButton btn_type="icon" icon_type="delete" @onclick="onAction('deletePacking')" :disabled="!modelPacking.PK || modelPacking.STATUS == 3"/>
            </v-col>
          </v-row>
          <v-row dense>
            <v-col md="4">
              <BaseInput :label="$t('container_no')" v-model="modelPacking.CONTAINER_NO" />
            </v-col>
            <v-col md="2">
              <BaseInput readonly number precision="2" :label="$t('total_gross')" v-model="modelPacking.GROSS_QTY" />
            </v-col>
            <v-col md="2">
              <BaseInput readonly number precision="2" :label="$t('total_tare')" v-model="modelPacking.TARE_QTY" />
            </v-col>
            <v-col md="2">
              <BaseInput readonly number precision="2" :label="$t('total_net')" v-model="modelPacking.NET_QTY" />
            </v-col>
            <v-col md="2">
              <BaseInput readonly number precision="2" :label="$t('number_of_bales')" v-model="modelPacking.BALES_QTY" />
            </v-col>
          </v-row>
          <v-row dense>
            <v-col md="4">
            </v-col>
            <v-col md="2">
              <BaseInput number precision="2" :label="$t('set_gross')" v-model="modelPacking.SET_GROSS_QTY" :disabled="modelPacking.STATUS == 3">
                <template v-slot:append>
                  <div class="d-flex">
                    <BaseIcon icon_size icon_type="set" @click="onAction('setGross')" :disabled="modelPacking.STATUS == 3" :icon_color="currentTheme"/>
                  </div>
                </template>
              </BaseInput>
            </v-col>
            <v-col md="2">
              <BaseInput number precision="2" :label="$t('set_tare')" v-model="modelPacking.SET_TARE_QTY" :disabled="modelPacking.STATUS == 3">
                <template v-slot:append>
                  <div class="d-flex">
                    <BaseIcon icon_size icon_type="set" @click="onAction('setTare')" :disabled="modelPacking.STATUS == 3" :icon_color="currentTheme"/>
                  </div>
                </template>
              </BaseInput>
            </v-col>
            <v-col md="2">
              <BaseInput number precision="2" :label="$t('set_net')" v-model="modelPacking.SET_NET_QTY" :disabled="modelPacking.STATUS == 3">
                <template v-slot:append>
                  <div class="d-flex">
                    <BaseIcon icon_size icon_type="set" @click="onAction('setNet')" :disabled="modelPacking.STATUS == 3" :icon_color="currentTheme"/>
                  </div>
                </template>
              </BaseInput>
            </v-col>
            <v-col md="2" class="d-flex justify-start">
              <BaseButton btn_type="icon" icon_type="set" :btn_text="$t('set_all_qty')" @onclick="onAction('setAllQty')" :disabled="modelPacking.STATUS == 3" />
            </v-col>
          </v-row>
          <v-row dense>
            <v-col md="12">
              <DataGridView
                ref="grdPacking"
                select_mode="Multiple"
                :max_height="grdPackingHeight"
                :header="headerList.grdPacking"
                sel_procedure="LG_SEL_3010400_3_NOCACHE"
                upd_procedure="LG_UPD_3010400_3"
                :filter_paras="[modelPacking.PK]"
                :update_paras="[
                  'PK',
                  'TLG_PO_DOC_D_PK',
                  'TLG_PO_DOC_M_PK',
                  'SEQ',
                  'LOT_NO',
                  'BALE_ID',
                  'UOM',
                  'GROSS_QTY',
                  'TARE_QTY',
                  'NET_QTY',
                  'DESCRIPTION',
                ]"
              />
            </v-col>
          </v-row>
        </v-card>
      </v-col>
    </v-row>
    <PONoDialog ref="refPODialog"  @callBackData="callBackPONo"/> 
    <GetBaleDialog ref="refGetBaleDialog"  @callBackData="callBackGetBale"/> 
    <Attachments2FolderDialog ref="refAttachments" master_table="TLG_PO_DOC_D0" :master_table_pk="modelInvoiceDetail.PK" @close="closeAttachments"/>
</v-container>
</template>

<script>
export default {
  layout: "default",
  middleware: "user",

  components: {
    PONoDialog: () => import("@/components/part/30/10/3010400_po_no"),
    GetBaleDialog: () => import("@/components/part/30/10/3010400_get_bale"),
    Attachments2FolderDialog: () => import("@/components/dialog/Attachments2FolderDialog"),
  },
  data: () => ({
    isShowLeft: true,
    headerList:{
      grdSearch: [],
      grdInvoice: [],
      grdPacking: [],
    },
    dataSearchList:{
      statusList: [],
    },
    modelSearch: {
      TCO_COMPANY_PK: null,
      FROM_DATE: null,
      TO_DATE: null,
      SLIP_NO: null,
      PO_NO : null,
      PARTNER: null,
      ITEM: null,
      STATUS: null,
      EMP_PK: null,
      EMP_YN: "N",
    },
    dataInvoiceList:{
      invoiceList: [],
    },
    modelInvoice: {
      _rowstatus: null,
      PK: null,
      SLIP_DATE: null,
      SLIP_NO: null,
      STATUS: null,
      STATUS_NAME: null,
      PO_NO: null,
      ORIGIN: null,
      ITEM_CODE: null,
      ITEM_NAME: null,
      PARTNER_NAME: null,
      EMP_PK: null,
      EMP_NAME: null,
      TLG_PO_PO_D_PK: null,
      TLG_PO_PO_M_PK: null,
      TCO_BUSPARTNER_PK: null,
      TLG_IT_ITEM_PK: null,
      TCO_COMPANY_PK: null,
    },
    modelInvoiceDetail: {
      PK: null,
    },
    dataPackingList: {
      _packingSelected: null,
      packingList: [],
    },
    modelPacking: {
      _rowstatus: null,
      PK: null,
      TLG_PO_DOC_M_PK: null,
      PACKING_DATE: null,
      CONTAINER_NO: null,
      DESCRIPTION: null,
      STATUS: null,
      STATUS_NAME: null,
      BALES_QTY: null,
      GROSS_QTY: null,
      TARE_QTY: null,
      NET_QTY: null,
      TOTAL_BALES_QTY: null,
      TOTAL_GROSS_QTY: null,
      TOTAL_TARE_QTY: null,
      TOTAL_NET_QTY: null,
      SET_GROSS_QTY: null,
      SET_TARE_QTY: null,
      SET_NET_QTY: null,
    },
    importPackingDetail: {
      templateFile: "report/30/10/rpt_3010400_imp_01.xlsx",
      prod: "CW_PRO_3010400_IMP01_1",
      execKey: null,
    }
  }),
  async created() {
    await this.initDataList();
    await this.initHeaderList();
    await this.initModelInvoice();
    await this.initModelPacking();
    this.importPackingDetail.execKey = this._uniqueID(); 
  },
  mounted() {
    this.modelSearch.EMP_PK = this.user.PK;
  },
  watch: {
    async 'modelInvoice.PK' (val){
      if (val) {
        await this.onAction("loadPackingList");
      }
    },
    async 'dataPackingList._packingSelected' (val){
      if (val) {
        await this.dsoPacking("select");
        this.dataPackingList.packingList = await this.dataPackingList.packingList.filter(e => e.PK);
      }
      else{
        await this.initModelPacking();
      }
    },
  },
  computed: {
    user() {
      return this.$store.getters["auth/user"];
    },
    grdSearchHeight() {
      return this.windowHeight - 350;
    },
    grdPackingHeight() {
      return this.windowHeight - 735;
    },
  },
  methods: {
    async onAction(pos) {
      switch(pos){
        case "popPONo":
          this.$refs.refPODialog.dialogIsShow = true;
          break;
        case "popGetBale":
          this.$refs.refGetBaleDialog.dialogIsShow = true;
          break;
        case "resetPONo":
          await this.initModelInvoice();
          break;
        case "search":
          await this.$refs.grdSearch.loadData();
          break;
        case "grdSearchClick":
          this.modelInvoice.PK = await this.$refs.grdSearch.selectedDatas[0].PK;
          await this.dsoInvoice("select");
          break;
        case "addInvoice":
          await this.initModelInvoice();
          break;
        case "saveInvoice":
            await this.dsoInvoice("update");
            await this.$refs.grdInvoice.saveData();
          break;
        case "deleteInvoice":
          this.modelInvoice._rowstatus = "d";
          await this.dsoInvoice("update");
          break;
        case "approveInvoice":
          this.processInvoice("APPROVE");
          break;
        case "cancelInvoice":
          this.processInvoice("CANCEL");
          break;
        case "loadInvoiceDetail":
          await this.$refs.grdInvoice.loadData();
          break;
        case "loadPackingList":
          await this._getDataList("LG_LST_3010400_NOCACHE", ["PACKING", this.modelInvoice.PK]).then(async (res) => {
            if (res.length) {
              this.dataPackingList.packingList = await res;
              this.dataPackingList._packingSelected = await res[res.length - 1].PK;
            }
            else{
              this.dataPackingList.packingList = await [{PK: null, NAME: this.$t("add_packing_list")}];
              this.dataPackingList._packingSelected = await null;
            }
          });
          break;
        case "addPacking":
          await this.dataPackingList.packingList.push({PK: null, NAME: this.$t("add_packing_list")});
          this.dataPackingList._packingSelected = await null;
          break;
        case "savePacking":
          await this.dsoPacking("update");
          break;
        case "deletePacking":
            this.modelPacking._rowstatus = "d";
            await this.dsoPacking("update");
          break;
        case "approvePacking":
          this.processPacking("APPROVE");
          break;
        case "cancelPacking":
          this.processPacking("CANCEL");
          break;
        case "loadPackingDetail":
          await this.$refs.grdPacking.loadData();
          break;
        case "savePackingDetail":
          await this.$refs.grdPacking.saveData();
          break;
        case "setGross":
          this.$refs.grdPacking.getSelectRowsData().forEach(data => {
            data.GROSS_QTY = this.modelPacking.SET_GROSS_QTY;
          });
          this.$refs.grdPacking.reFresh();
          break;
        case "setTare":
          this.$refs.grdPacking.getSelectRowsData().forEach(data => {
            data.TARE_QTY = this.modelPacking.SET_TARE_QTY;
          });
          this.$refs.grdPacking.reFresh();
          break;
        case "setNet":
          this.$refs.grdPacking.getSelectRowsData().forEach(data => {
            data.NET_QTY = this.modelPacking.SET_NET_QTY;
          });
          this.$refs.grdPacking.reFresh();
          break;
        case "setAllQty":
          this.$refs.grdPacking.getSelectRowsData().forEach(data => {
            data.GROSS_QTY = this.modelPacking.SET_GROSS_QTY;
            data.TARE_QTY = this.modelPacking.SET_TARE_QTY;
            data.NET_QTY = this.modelPacking.SET_NET_QTY;
          });
          this.$refs.grdPacking.reFresh();
          break;
      }
    },

    async dsoInvoice(action){
      await this._dsoCall({
        type: "control",
        selpro: "LG_SEL_3010400_1_NOCACHE",
        updpro: "LG_UPD_3010400_1",
        para: [this.modelInvoice.PK],
        elname: [
          "_rowstatus",
          "PK",
          "SLIP_DATE",
          "SLIP_NO",
          "STATUS",
          "ORIGIN",
          "ITEM_CODE",
          "ITEM_NAME",
          "PARTNER_NAME",
          "EMP_PK",
          "DESCRIPTION",
          "TLG_PO_PO_D_PK",
          "TLG_PO_PO_M_PK",
          "TCO_BUSPARTNER_PK",
          "TLG_IT_ITEM_PK",
          "TCO_COMPANY_PK",
        ],
        data: this.modelInvoice,
      }, action, false).then(async (res) => {
        if(res){
          switch(action){
            case "select":
              this.modelInvoice = {...res};
              this.modelInvoice._rowstatus = "u";
              this.modelPacking.TLG_PO_DOC_M_PK = this.modelInvoice.PK;
              await this.onAction("loadInvoiceDetail");
              break;
            case "update":
              switch(this.modelInvoice._rowstatus){
                case "i":
                  this.modelInvoice = {...res};
                  this.modelInvoice._rowstatus = "u";
                  this.modelPacking.TLG_PO_DOC_M_PK = this.modelInvoice.PK;
                  await this.onAction("loadInvoiceDetail");
                  this.initModelPacking();
                  break
                case "u":
                  this.modelInvoice = {...res};
                  this.modelInvoice._rowstatus = "u";
                  this.modelPacking.TLG_PO_DOC_M_PK = this.modelInvoice.PK;
                  break;
                case "d":
                  this.onAction('addInvoice');
                  break;
              }
              break;
            }
          }
      });
    },

    async dsoPacking(action){
      await this._dsoCall({
        type: "control",
        selpro: "LG_SEL_3010400_2_NOCACHE",
        updpro: "LG_UPD_3010400_2",
        para: [this.dataPackingList._packingSelected],
        elname: [
          "_rowstatus",
          "PK",
          "TLG_PO_DOC_M_PK",
          "CONTAINER_NO",
          "PACKING_DATE",
          "DESCRIPTION",
        ],
        data: this.modelPacking,
      }, action, false).then(async (res) => {
        if(res){
          switch(action){
            case "select":
              if (Object.values(res).length) {
                this.modelPacking = {...res};
                this.modelPacking._rowstatus = "u";
                await this.onAction("loadPackingDetail");
              }
              else {
                this.initModelPacking();
              }
              break;
            case "update":
              switch(this.modelPacking._rowstatus){
                case "i":
                  this.modelPacking = {...res};
                  this.modelPacking._rowstatus = "u";
                  break
                case "u":
                  this.modelPacking = {...res};
                  this.modelPacking._rowstatus = "u";
                  break;
                case "d":
                  break;
              }
              await this.onAction("savePackingDetail");
              await this.onAction("loadPackingList");
              break;
            }
          }
      });
    },

    async processInvoice(action){
      await this._dsoCall({
        type: "process",
        updpro: "LG_PRO_3010400_1",
        para: [ action, this.modelInvoice.PK ]
      }, "process", false).then((res) => {
        this.dsoInvoice("select");
        this.dsoPacking("select");
        this.showNotification("success", this.$t(res[0].RTN_MSG));
      });
    },

    async processPacking(action){
      await this._dsoCall({
        type: "process",
        updpro: "LG_PRO_3010400_2",
        para: [ action, this.modelPacking.PK ]
      }, "process", false).then((res) => {
        this.dsoPacking("select");
        this.showNotification("success", this.$t(res[0].RTN_MSG));
      });
    },

    async callBackPONo(data){
      if (this.modelInvoice.PO_NO != data.PO_NO) {
        await this.onAction("addInvoice");
        this.modelInvoice.TLG_PO_PO_M_PK = data.TLG_PO_PO_M_PK;
        this.modelInvoice.TLG_PO_PO_D_PK = data.TLG_PO_PO_D_PK;
        this.modelInvoice.TCO_BUSPARTNER_PK = data.SUPPLIER_PK;
        this.modelInvoice.TLG_IT_ITEM_PK = data.PO_ITEM_PK;
        this.modelInvoice.PO_NO = data.PO_NO;
        this.modelInvoice.PARTNER_NAME = data.PARTNER_NAME;
        this.modelInvoice.ITEM_NAME = data.ITEM_NAME;
        await this.dsoInvoice("update");
      }
    },

    async callBackGetBale(data){
      for (var i = 0; i < data.length; i++) {
        this.$refs.grdPacking.addRowStruct({
          TLG_PO_DOC_M_PK: this.modelInvoice.PK,
          TLG_PO_DOC_D_PK: this.modelPacking.PK,
          BALE_ID: data[i].BALE_ID,
          SEQ: this.$refs.grdPacking.getDataSource().length + 1,
          LOT_NO: data[i].TTSHIPM
        });
      }
    },

    onAfterLoadInvoice(){
      this.$refs.grdInvoice.getDataSource().forEach(invoice => {
        if (!invoice.PK) {
          invoice._rowstatus = "i";
        }
      });
    },

    async onAfterImport(obj) {
      await this.onAction("loadPackingList");
      await this.dsoPacking("select");
      this.importPackingDetail.execKey = this._uniqueID(); 
    },

    async cellDblClickInvoice({column, data}){
      if (data.PK && column.dataField == "ATTACHED_FILE") {
        this.modelInvoiceDetail.PK = this.$refs.grdInvoice.selectedDatas[0].PK;
        this.$refs.refAttachments.dialogIsShow = true;
      }
    },

    async closeAttachments(files){
      let _rowstatusBefore = this.$refs.grdInvoice.selectedDatas[0]._rowstatus;
      await this.$refs.grdInvoice.setCellValue("ATTACHED_FILE", files + " files", this.modelInvoiceDetail.PK);
      if (_rowstatusBefore != "u") {
        this.$refs.grdInvoice.setCellValue("_rowstatus", "", this.modelInvoiceDetail.PK);
        // this.$refs.grdInvoice.selectedDatas[0]._rowstatus = null;
        this.$refs.grdInvoice.endUpdate();

        // this.$refs.grdInvoice.getDataSource()._rowstatus = null;
      }
    },

    async initHeaderList(){
      this.headerList.grdSearch = 
      [
        {
          dataField: "SLIP_DATE",
          caption: this.$t("date"),
          allowEditing: false,
          dataType: "date",
          format: this.curLang.DATE_FORMAT,
        },
        {
          dataField: "SLIP_NO",
          caption: this.$t("slip_no"),
          allowEditing: false,
        },
        {
          dataField: "STATUS",
          caption: this.$t("status"),
          allowEditing: false,
        },
        {
          dataField: "PO_NO",
          caption: this.$t("po_no"),
          allowEditing: false,
        },
        {
          dataField: "ITEM_CODE",
          caption: this.$t("item_code"),
          allowEditing: false,
        },
        {
          dataField: "ITEM_NAME",
          caption: this.$t("item_name"),
          allowEditing: false,
        },
        {
          dataField: "PARTNER_NAME",
          caption: this.$t("customer"),
          allowEditing: false,
        },
        {
          dataField: "EMP_NAME",
          caption: this.$t("customer"),
          allowEditing: false,
        },
      ];
      this.headerList.grdInvoice = 
      [
        {
          dataField: "DOC_TYPE",
          caption: this.$t("doc_type"),
          allowEditing: false,
        },
        {
          dataField: "DOC_TYPE_NAME",
          caption: this.$t("doc_type_name"),
          allowEditing: false,
        },
        {
          dataField: "DOC_ID",
          caption: this.$t("document_number"),
        },
        {
          dataField: "DESCRIPTION",
          caption: this.$t("description"),
        },
        {
          dataField: "ATTACHED_FILE",
          caption: this.$t("attached_file"),
          allowEditing: false,
        },
      ];
      this.headerList.grdPacking = 
      [
        {
          dataField: "SEQ",
          caption: this.$t("no"),
        },
        {
          dataField: "BALE_ID",
          caption: this.$t("bale_id"),
        },
        {
          dataField: "UOM",
          caption: this.$t("uom"),
        },
        {
          dataField: "GROSS_QTY",
          caption: this.$t("gross"),
          dataType: "number",
          formatFloat: 2,
        },
        {
          dataField: "TARE_QTY",
          caption: this.$t("tare"),
          dataType: "number",
          formatFloat: 2,
        },
        {
          dataField: "NET_QTY",
          caption: this.$t("net"),
          dataType: "number",
          formatFloat: 2,
        },
        {
          dataField: "DESCRIPTION",
          caption: this.$t("remark"),
        },
      ];
    },

    async initDataList(){
      this.dataSearchList.statusList = [{CD: 1, NM: this.$t("save") }, {CD: 3, NM: this.$t("approve") }, {CD: 4, NM: this.$t("cancel") }]
      this.dataInvoiceList.invoiceList = [{PK: null, NAME: this.$t("invoice") + " 1"}]
      this.dataInvoiceList.originList = await this._getCommonCode('LGCM0350')
    },

    async initModelInvoice(){
      this.modelInvoice._rowstatus = "i";
      this.modelInvoice.PK = null;
      this.modelInvoice.SLIP_DATE = new Date().toISOString().substr(0, 10).replaceAll("-", "");
      this.modelInvoice.SLIP_NO = null;
      this.modelInvoice.STATUS = null;
      this.modelInvoice.STATUS_NAME = null;
      this.modelInvoice.PO_NO = null;
      this.modelInvoice.ORIGIN = null;
      this.modelInvoice.ITEM_CODE = null;
      this.modelInvoice.ITEM_NAME = null;
      this.modelInvoice.PARTNER_NAME = null;
      this.modelInvoice.EMP_NAME = this.user.THR_ABEMP_PK ? this.user.USER_NAME : null;
      this.modelInvoice.EMP_PK = this.user.THR_ABEMP_PK;
      this.modelInvoice.DESCRIPTION = null;
      this.modelInvoice.TLG_PO_PO_D_PK = null;
      this.modelInvoice.TLG_PO_PO_M_PK = null;
      this.modelInvoice.TCO_BUSPARTNER_PK = null;
      this.modelInvoice.TLG_IT_ITEM_PK = null;
      this.modelInvoice.TCO_COMPANY_PK = this.user.TCO_COMPANY_PK;
      this.$refs.grdInvoice.Clear();
      this.initModelPacking();
    },

    async initModelPacking(){
      this.dataPackingList._packingSelected = null;
      this.modelPacking._rowstatus = "i";
      this.modelPacking.PK = null;
      this.modelPacking.TLG_PO_DOC_M_PK = this.modelInvoice.PK;
      this.modelPacking.PACKING_DATE = new Date().toISOString().substr(0, 10).replaceAll("-", "");
      this.modelPacking.CONTAINER_NO = null;
      this.modelPacking.DESCRIPTION = null;
      this.modelPacking.STATUS = null;
      this.modelPacking.STATUS_NAME = null;
      this.modelPacking.BALES_QTY = null;
      this.modelPacking.GROSS_QTY = null;
      this.modelPacking.TARE_QTY = null;
      this.modelPacking.NET_QTY = null;
      this.$refs.grdPacking.Clear();
    },
  },
};
</script>
