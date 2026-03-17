<template>
<v-container fluid v-resize="onResize">
  <v-row class="pt-1" dense>
    <v-col md="12">
      <v-row class="pt-1" dense>
        <v-col md="2">
          <v-text-field ref="bcPallet" v-model="bcPallet" autofocus @keypress.enter="onScanPallet" dense :hide-details="true" :outlined="false" :clearable="true" :label="$t('scan_buyer_pallet_no')" />
        </v-col>
        <v-col md="1" class="d-flex justify-start">
          <BaseButton icon_type="set" :btn_text="$t('scan')" @onclick="onScanPallet" />
        </v-col>
        <v-col md="2">
          <v-text-field ref="bcBox" v-model="bcBox" @keypress.enter="onScanBox" dense :hide-details="true" :outlined="false" :clearable="true" :label="$t('scan_buyer_box_no')" />
        </v-col>
        <v-col md="1" class="d-flex justify-start">
          <BaseButton icon_type="set" :btn_text="$t('scan')" @onclick="onScanBox" />
        </v-col>
        <v-col md="2">
          <BaseInput readonly :label="$t('checker')" v-model="empName" :placeholder="$t('doubleclick_to_get_checker')" @dblClick="$refs.refEmployeeDialog.dialogIsShow = true;">
            <template v-slot:append>
              <div class="d-flex">
                <BaseIcon icon_size icon_type="popup" @click="$refs.refEmployeeDialog.dialogIsShow = true;" />
              </div>
            </template>
          </BaseInput>
        </v-col>
        <v-col md="1" class="d-flex justify-end">
          <b style="color: red">{{ $t(status) }}</b>
        </v-col>
        <v-col md="3" class="d-flex justify-end">
          <BaseButton icon_type="restore" :btn_text="$t('recheck')" @onclick="onRecheck" v-show="status == '' || status == 'SAVE'"/>
          <BaseButton icon_type="save" :btn_text="$t('save')" @onclick="onSave" v-show="status == '' || status == 'SAVE'"/>
          <BaseButton icon_type="confirm" :btn_text="$t('confirm')" @onclick="onConfirm" v-show="status == 'SAVE'"/>
        </v-col>
      </v-row>
      <v-row class="pt-3" dense>
        <v-col md="12">
          <table border="1" cellspacing="0" cellspadding="0" style="height: 100%; width: 100%; text-align: center; border-color: rgba(0, 0, 0, 0.5) !important; color: #333 !important;">
            <tr style="font-size: 36px; font-weight: bold;">
              <td colspan="2">
                {{ $t("buyer_pallet_no") + " (" + palletNo + ")" }}
              </td>
            </tr>
            <tr style="font-size: 28px; font-weight: bold; background-color: #f6f7cb;">
              <td style="width: 50%;">
                {{ itemInfo }}
              </td>
              <td>
                {{ sopoNo }}
              </td>
            </tr>
            <tr style="font-size: 26px; font-weight: bold;">
              <td>
                {{ $t("total_box_qty") + " (" + boxQty + " box)" }}
              </td>
              <td>
                {{ $t("total_goods_qty") + " (" + boxGoodsQty + ")" }}
              </td>
            </tr>
            <tr style="font-size: 26px; font-weight: bold;">
              <td>
                {{ $t("count_scanning_box_qty") + " (" + scanningQty + " box)" }}
              </td>
              <td>
                {{ $t("count_scanning_goods_qty") + " (" + scanningGoodsQty + ")" }}
              </td>
            </tr>
          </table>
        </v-col>
      </v-row>
      <v-row class="pt-1" dense>
        <v-col md="12">
          <DataGridView
            ref="grdBoxError"                   
            select_mode="Single"
            :auto_load="true"
            :max_height="150"
            :header="[
              {dataField: 'SEQ',caption: this.$t('seq'), allowEditing: false, alignment: 'center', },
              {dataField: 'ITEM_BC',caption: this.$t('buyer_box_no'), allowEditing: false, alignment: 'center', },
              {dataField: 'QTY',caption: this.$t('qty'), allowEditing: false, alignment: 'center', dataType: 'number', formatFloat: 0, },
            ]"
            sel_procedure="NOPROC"
            :filter_paras="[]" 
          />
        </v-col>
      </v-row>
      <v-row class="pt-1" dense>
        <v-col md="12">
          <DataGridView
            ref="grdBox"          
            select_mode="MultipleHideBox"
            :auto_load="true"
            :max_height="400"      
            @setDataSource="onAfterLoadBox"
            sel_procedure="LG_SEL_MEPD040_B_NOCACHE"
            upd_procedure="LG_UPD_MEPD040_B_NOCACHE"
            :filter_paras="[this.palletPK]" 
            :update_paras="[
              'TLG_PA_PACKAGES_PK',
              'VALIDATE_YN',
              'VALIDATE_EMP_PK',
            ]"                  
            :header="[
              {dataField: 'SEQ',caption: this.$t('seq'), allowEditing: false, alignment: 'center', },
              {dataField: 'ITEM_BC',caption: this.$t('buyer_box_no'), allowEditing: false, alignment: 'center', },
              {dataField: 'QTY',caption: this.$t('qty'), allowEditing: false, alignment: 'center', dataType: 'number', formatFloat: 0, },
              {dataField: 'VALIDATE_YN',caption: this.$t('status'), allowEditing: false, alignment: 'center', },
            ]"
          />
        </v-col>
      </v-row>
    </v-col>
  </v-row>
  <CancelPalletConfirmDialog ref="refCancelPalletConfirm" :dialogInfo="[$t('do_you_want_cancel_pallet'),'warning']" @onConfirm="onCancelPallet()" />
  <DeleteBoxConfirmDialog ref="refDeleteBoxConfirm" :dialogInfo="[$t('do_you_want_delete_box'),'warning']" @onConfirm="onDeleteBox()" />
  <EmployeeDialog ref="refEmployeeDialog" @callBackData="callBackEmployee" :multiSelectMode="false" />
</v-container>
</template>

<script>
export default {
  name: "pallet-creation-dialog",
  components: {
    CancelPalletConfirmDialog: () => import("@/components/dialog/ConfirmDialog"),
    DeleteBoxConfirmDialog: () => import("@/components/dialog/ConfirmDialog"),
    EmployeeDialog: () => import("@/components/dialog/EmployeeDialog"),
  },

  props: {},

  data: () => ({
    bcPallet: null,
    bcBox: null,
    empName: null,
    empPK: null,
    palletPK: null,
    palletNo: "-",
    boxNo: "-",
    itemInfo: "-",
    status: "",
    customer: "",
    sopoNo: "-",
    boxQty: 0,
    boxGoodsQty: 0,
    scanningQty: 0,
    scanningGoodsQty: 0,
  }),
  async created() {
  },

  mounted(){
    console.log(this.user);
    this.empPK = this.user.THR_ABEMP_PK;
    this.empName = this.user.THR_ABEMP_PK ? this.user.USER_NAME : "";
    this.$refs.bcPallet.focus();
  },

  computed: {
    user() {
      return this.$store.getters["auth/user"];
    },
  },

  methods: {
    async onScanPallet(){
      await this._dsoCall({type: "process", updpro: "LG_PRO_MEPD040_SCAN_P_NOCACHE", para: [this.bcPallet]}, "update", false).then((res) => {
        if(res.length){
          this.palletPK = res[0].TLG_PA_PACKAGES_PK;
          this.palletNo = res[0].ITEM_BC;
          this.status = res[0].STATUS;
          this.itemInfo = res[0].ITEM_INFO;
          this.sopoNo = res[0].PO_NO;
          this.empPK = res[0].VALIDATE_EMP_PK;
          this.empName = res[0].VALIDATE_EMP_NM;
          this.$refs.grdBoxError.Clear();
          this.$refs.grdBox.loadData();
        }
        else{
          this.showNotification("danger", this.$t("warning"), this.bcPallet + " - " + this.$t("buyer_pallet_barcode_is_not_available"), 100);
        }
      });
      this.bcPallet = null;
      this.$refs.bcPallet.focus();
    },

    onAfterLoadBox(){
      var dataGrdBox = this.$refs.grdBox.getDataSource();
      if(dataGrdBox.length){
        for (let i = 0; i < dataGrdBox.length; i++) {
          if(dataGrdBox[i].VALIDATE_YN == "Yes"){
            dataGrdBox[i]._rowstatus = "i";
          }
        }
      }
      this.onCheckValidateBox();
      this.bcBox = null;
      this.$refs.bcBox.focus();
    },

    async onScanBox(){
      if(!this.palletPK){
        this.showNotification("danger", this.$t("warning"), this.$t("please_scan_buyer_pallet_barcode"), 100);
        return
      }

      await this._dsoCall({type: "process", updpro: "LG_PRO_MEPD040_SCAN_B_NOCACHE", para: [this.bcBox]}, "update", false).then((res) => {
        if(res.length){
            this.boxNo = res[0].ITEM_BC;
        }
      });
      
      var dataGrdBox = this.$refs.grdBox.getDataSource();
      let i = 0;
      if(dataGrdBox.length){
        for (i = 0; i < dataGrdBox.length; i++) {
          if(dataGrdBox[i].ITEM_BC == this.boxNo){
            if(dataGrdBox[i]._rowstatus != "i"){
              dataGrdBox[i]._rowstatus = "u";
              dataGrdBox[i].VALIDATE_YN = "Yes";
            }
            break;
          }
        }
      }

      if(i == dataGrdBox.length){
        this.showNotification("danger", this.$t("warning"), this.boxNo + " - " + this.$t("buyer_box_barcode_is_not_available"), 100);
        await this._dsoCall({type: "process", updpro: "LG_PRO_MEPD040_SCAN_B_ERROR_NOCACHE", para: [this.boxNo]}, "update", false).then((res) => {
          if(res.length){
            this.$refs.grdBoxError.addRowStruct({
              SEQ : this.$refs.grdBoxError.getDataSource().length + 1,
              ITEM_BC : res[0].ITEM_BC,
              QTY : res[0].QTY,
            })
          }
        });

        var dataGrdBoxError = this.$refs.grdBoxError.getDataSource();
        if(dataGrdBoxError.length){
          for (let i = 0; i < dataGrdBoxError.length; i++) {
            dataGrdBoxError[i]._rowstatus = "d";
          }
        }
      }
      else{
        this.onCheckValidateBox();
      }

      this.bcBox = null;
      this.$refs.bcBox.focus();
    },

    onCheckValidateBox(){
      var dataGrdBox = this.$refs.grdBox.getDataSource();
      if(dataGrdBox.length){
        var valBoxQty = 0, valBoxGoodsQty = 0, valScanningQty = 0, valScanningGoodsQty = 0;
        for (let i = 0; i < dataGrdBox.length; i++) {
          valBoxQty ++;
          valBoxGoodsQty += parseInt(dataGrdBox[i].QTY);
          if(dataGrdBox[i].VALIDATE_YN == "Yes"){
            valScanningQty ++;
            valScanningGoodsQty += parseInt(dataGrdBox[i].QTY);
          }
        }
        this.boxQty = new Intl.NumberFormat().format(valBoxQty);
        this.boxGoodsQty = new Intl.NumberFormat().format(valBoxGoodsQty);
        this.scanningQty = new Intl.NumberFormat().format(valScanningQty);
        this.scanningGoodsQty = new Intl.NumberFormat().format(valScanningGoodsQty);
      }
      this.bcBox = null;
      this.$refs.bcBox.focus();
    },

    onRecheck(){
      var dataGrdBox = this.$refs.grdBox.getDataSource();
      if(dataGrdBox.length){
        for (let i = 0; i < dataGrdBox.length; i++) {
          dataGrdBox[i]._rowstatus = "d";
          dataGrdBox[i].VALIDATE_YN = "No";
        }
      }
      this.$refs.grdBoxError.Clear();
      this.$refs.grdBox.saveData();
      this.bcBox = null;
      this.$refs.bcBox.focus();
    },

    onSave(){
      this.$refs.grdBox.saveData();
    },

    async onConfirm(){
      if(!this.empPK){
        this.showNotification("danger", this.$t("warning"), this.$t("please_choose_checker"), 100);
        return;
      }

      var dataGrdBox = this.$refs.grdBox.getDataSource();
      var checkScanBox = 0
      for (let i = 0; i < dataGrdBox.length; i++) {
        if(dataGrdBox[i].VALIDATE_YN == "Yes" && dataGrdBox[i]._rowstatus == "i"){
            checkScanBox++;
          }
      }

      if(checkScanBox == dataGrdBox.length){
        await this._dsoCall({type: "process", updpro: "LG_PRO_MEPD040_CONFIRM_NOCACHE", para: [this.palletPK, this.empPK]}, "update", false).then((res) => {
          if(res.length){
            this.bcPallet = this.palletNo;
            this.onScanPallet();
          }
        });
      }
      else{
        this.showNotification("danger", this.$t("warning"), this.$t("please_scan_and_save_all_buyer_box"), 100);
      }
    },

    callBackEmployee(data){
      this.empPK = data.PK;
      this.empName = data.FULL_NAME;
    },
  },
};
</script>