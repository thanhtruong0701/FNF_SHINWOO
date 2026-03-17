<template>
<v-container fluid v-resize="onResize">
  <v-row class="pt-1" dense>
    <v-col md="12">      
      <v-row class="pt-1" dense>  
        <v-col md="6">      
          <v-row class="pt-1" dense>        
            <v-col md="4">
              <v-text-field ref="txtBoxBarCode" v-model="txtBoxBarCode" autofocus @keypress.enter="onScanPallet('1')" dense :hide-details="true" :outlined="false" :clearable="true" :label="$t('scan_internal_fg_box')" />
            </v-col>
            <v-col md="4">     
              <BaseInput  :label="$t('item')" v-model="txtItem01" readonly></BaseInput>        
            </v-col>
            <v-col md="2">     
              <BaseInput  :label="$t('cavity')" v-model="txtCavity01" readonly></BaseInput>        
            </v-col>
            <v-col md="2">     
              <BaseInput  :label="$t('box_qty')" v-model="txtQty01" readonly></BaseInput>        
            </v-col>
          </v-row>                                
        </v-col>
        <v-col md="6">      
          <v-row class="pt-1" dense>        
            <v-col md="4">
              <v-text-field ref="txtBuyerBarcode" v-model="txtBuyerBarcode" @keypress.enter="onScanPallet('2')" dense :hide-details="true" :outlined="false" :clearable="true" :label="$t('scan_buyer_box')" />
            </v-col>
           <v-col md="4">     
              <BaseInput  :label="$t('item')" v-model="txtItem02" readonly></BaseInput>        
            </v-col>
            <v-col md="2">     
              <BaseInput  :label="$t('cavity')" v-model="txtCavity02" readonly></BaseInput>        
            </v-col>
            <v-col md="2">     
              <BaseInput  :label="$t('box_qty')" v-model="txtQty02" readonly></BaseInput>        
            </v-col>
          </v-row>                                
        </v-col>
      </v-row>  
      <v-row class="pt-1" dense>
        <v-col md="4">              
        </v-col>
        <v-col md="2">
          <BaseDatePicker v-model="mapDate" default :label="$t('date')"></BaseDatePicker>            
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
        <v-col md="4" class="d-flex justify-end"> 
          <BaseButton icon_type="save" :btn_text="$t('mapping')" @onclick="onMapping"/>             
          <BaseButton icon_type="confirm" :btn_text="$t('confirm')" @onclick="onConfirm"/>
          <BaseButton icon_type="clear" :btn_text="$t('clear')" @onclick="onClear"/>
        </v-col>
      </v-row>
      <v-row class="pt-1" dense>
        <v-col md="12">
          <DataGridView
            ref="grdMapping01"          
            select_mode="MultipleHideBox"
            :auto_load="true"
            :max_height="heightGrdDetail"      
            @setDataSource="onAfterLoadMapping01"
            sel_procedure="LG_SEL_MEPD060_TAB01_MAP_NOCACHE"
            upd_procedure=""
            :filter_paras="[this.txtRandPointID]" 
            :header="[
              {dataField: 'SEQ',caption: this.$t('seq'), allowEditing: false, alignment: 'center' },
              {dataField: 'INT_ITEM_BC',caption: this.$t('internal_fg_box'), allowEditing: false, alignment: 'center'},
              {dataField: 'INT_BOX_QTY',caption: this.$t('internal_fg_box_qty'), allowEditing: false, alignment: 'center', dataType: 'number', formatFloat: 0},                                        
              {dataField: 'BUYER_ITEM_BC',caption: this.$t('buyer_box'), allowEditing: false, alignment: 'center', },
              {dataField: 'BUYER_BOX_QTY',caption: this.$t('buyer_box_qty'), allowEditing: false, alignment: 'center', dataType: 'number', formatFloat: 0, },
              {dataField: 'MAP_QTY',caption: this.$t('map_qty'), allowEditing: false, alignment: 'center', dataType: 'number', formatFloat: 0, },
              {dataField: 'ITEM_CODE',caption: this.$t('item_code'), allowEditing: false},
              {dataField: 'ITEM_NAME',caption: this.$t('item_name'), allowEditing: false},
              {dataField: 'UOM',caption: this.$t('uom'), allowEditing: false, alignment: 'center'},
              {dataField: 'CRT_DT',caption: this.$t('mapping_time'), allowEditing: false},
            ]"
          />
        </v-col>
      </v-row>
    </v-col>
  </v-row>
  <CancelPalletConfirmDialog ref="refCancelPalletConfirm" :dialogInfo="[$t('do_you_want_cancel_pallet'),'warning']" @onConfirm="onCancelPallet()" />
  <EmployeeDialog ref="refEmployeeDialog" @callBackData="callBackEmployee" :multiSelectMode="false" />
</v-container>
</template>

<script>
export default {
  name: "pallet-creation-dialog",
  components: {
    CancelPalletConfirmDialog: () => import("@/components/dialog/ConfirmDialog"),
    EmployeeDialog: () => import("@/components/dialog/EmployeeDialog"),
  },

  props: {},

  data: () => ({
    empName: null,
    empPK: null,
    
    txtBoxBarCode: null,
    txtBuyerBarcode: null,
    txtPK01: null,
    txtItem01: null,
    txtCavity01: null,
    txtQty01: null,
    txtPK02: null,
    txtItem02: null,
    txtCavity02: null,
    txtQty02: null,
    mapDate: '',
    txtRandPointID: 0,
    txtRandExecKey: 0,
  }),
  async created() {
    this.onCreateRand();
  },

  mounted(){
    this.empPK = this.user.THR_ABEMP_PK;
    this.empName = this.user.THR_ABEMP_PK ? this.user.USER_NAME : "";
    this.$refs.txtBoxBarCode.focus();
  },

  computed: {
    user() {
      return this.$store.getters["auth/user"];
    },
    heightGrdDetail() {
      return this.windowHeight * 0.65;
    },
  },

  methods: {
    onCreateRand() {
      this.txtRandPointID = new Date().getTime().toString() + (parseInt(Math.random() * 1000) + 1).toString();
    },

    async onScanPallet(scan_type){
      if (this.txtBoxBarCode == "" && scan_type == '1') {
            this.showNotification(
              "warning",
              this.$t("please_input_item_barcode"),
              "",
              4000
            );
          }
       if (this.txtBuyerBarcode == "" && scan_type == '2') {
            this.showNotification(
              "warning",
              this.$t("please_input_item_barcode"),
              "",
              4000
            );
          }  else {
            const res = await this._callProcedure(
                    "LG_PRO_MEPD060_TAB01_SCAN_NOCACHE",
                    [
                      scan_type,
                      scan_type == '1' ? this.txtBoxBarCode :  this.txtBuyerBarcode,
                      this.txtRandPointID
                    ]
                  );
                  if (res.length > 0) {
                    if (res[0].STATUS == `000`) {
                      if (scan_type == '1')
                      {
                       
                          this.txtPK01 = res[0].PK;
                          this.txtItem01 = res[0].ITEM_CODE;                       
                          this.txtCavity01 = res[0].CAVITY_CODE;                       
                          this.txtQty01 = res[0].BOX_QTY;                       
                        
                      }
                      else
                      {
                          this.txtPK02 = res[0].PK;
                          this.txtItem02 = res[0].ITEM_CODE;                       
                          this.txtCavity02 = res[0].CAVITY_CODE;                       
                          this.txtQty02 = res[0].BOX_QTY; 
                          this.txtBuyerBarcode = res[0].ITEM_BC;
                      }
                      
                    } else {
                      if (res[0].STATUS_NM != null && res[0].STATUS_NM != "") {
                        this.showNotification(
                          "danger",
                          res[0].STATUS_NM,
                          "",
                          4000
                        );
                      
                         if (scan_type == '1')
                          {
                            this.txtBoxBarCode = null;
                            this.$refs.txtBoxBarCode.focus();                                                  
                          }
                          else
                          {
                            this.txtBuyerBarcode = null;
                            this.$refs.txtBuyerBarcode.focus(); 
                          }

                      }
                    }
                  }
                  
          }
    },

    async onMapping(){
      if(!this._hasValue(this.txtPK01)){
        this.showNotification("danger", this.$t("warning"), this.$t("please_scan_internal_box"), 100);
        return;
      }
      if(!this._hasValue(this.txtPK02)){
        this.showNotification("danger", this.$t("warning"), this.$t("please_scan_buyer_box"), 100);
        return;
      }
      if(this.txtItem01 != this.txtItem02){
        this.showNotification("danger", this.$t("warning"), this.$t("item_not_same"), 100);
        return;
      }
      if(this.txtQty01 != this.txtQty02){
        this.showNotification("danger", this.$t("warning"), this.$t("qty_not_same"), 100);
        return;
      }

      await this._dsoCall({type: "process", updpro: "LG_PRO_MEPD060_TAB01_MAP_NOCACHE", para: [this.txtRandPointID, this.txtPK01, this.txtPK02]}, "update", false).then((res) => {
        if(res.length){
            if (this._hasValue(res[0].STATUS)) {
              this.showNotification(res[0].STATUS == "1" ? "success" : "warning",res[0].STATUS_NM);
            }                     
            this.onClearControl();
            this.$refs.grdMapping01.loadData();
            
        }
      });
    },

    async onConfirm(){
      if(!this.empPK){
        this.showNotification("danger", this.$t("warning"), this.$t("please_choose_checker"), 100);
        return;
      }
      if(!this._hasValue(this.mapDate)){
        this.showNotification("danger", this.$t("warning"), this.$t("please_choose_date"), 100);
        return;
      }

      if(this.$refs.grdMapping01.getDataSource().length > 0){
         this.txtRandExecKey = new Date().getTime().toString() + (parseInt(Math.random() * 1000) + 1).toString();
        await this._dsoCall({type: "process", updpro: "LG_PRO_MEPD060_TAB01_CONFIRM_NOCACHE", para: [this.txtRandExecKey,this.txtRandPointID, this.mapDate, this.empPK]}, "update", false).then((res) => {
          if(res.length){
              if (this._hasValue(res[0].STATUS)) {
                this.showNotification(res[0].STATUS == "1" ? "success" : "warning",res[0].STATUS_NM);
              }                     
            this.onNew();
          }
        });
      }
      else{
        this.showNotification("danger", this.$t("warning"), this.$t("no_mapping_data"), 100);
      }
    },

    async onClear(){
      this.txtRandExecKey = new Date().getTime().toString() + (parseInt(Math.random() * 1000) + 1).toString();
      await this._dsoCall({type: "process", updpro: "LG_PRO_MEPD060_TAB01_CLEAR", para: [this.txtRandPointID]}, "update", false).then((res) => {
        if(res.length){
            if (this._hasValue(res[0].STATUS)) {
              this.showNotification(res[0].STATUS == "1" ? "success" : "warning",res[0].STATUS_NM);
            }                     
          this.onNew();
        }
      });
    },

    onNew(){
      this.onCreateRand();
      this.$refs.grdMapping01.Clear();
     this.onClearControl();
    },

    onClearControl(){     
      this.txtBoxBarCode = '';
      this.txtPK01 = '';
      this.txtItem01 = '';
      this.txtCavity01 = '';
      this.txtQty01 = 0;
      this.txtBuyerBarcode = '';
      this.txtPK02 = '';
      this.txtCavity02 = '';
      this.txtItem02 = '';
      this.txtQty02 = 0;
    },

    callBackEmployee(data){
      this.empPK = data.PK;
      this.empName = data.FULL_NAME;
    },

  },
};
</script>