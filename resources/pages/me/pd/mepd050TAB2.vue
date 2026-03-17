<template>
<v-container fluid v-resize="onResize">
  <v-card class="px-5 py-3 mb-3">
    <v-row class="pt-1" dense>
      <v-col md="2">
        <v-text-field :readonly="showMapping" :clearable="!showMapping" :background-color="showMapping ? 'grey lighten-2' : ''" ref="txtScanGDReq" v-model="txtScanGDReq" autofocus @keypress.enter="onScanGDReq()" dense :hide-details="true" :outlined="false" :label="$t('scan_gd_request')" />
      </v-col>
      <v-col md="1" class="d-flex justify-start">
        <BaseButton icon_type="bc_scan" :btn_text="$t('scan')" @onclick="onScanGDReq()" />
      </v-col>
      <v-col md="2">
        <BaseInput :label="$t('so_list')" v-model="txtSOList" readonly/>
      </v-col>
      <v-col md="2">
        <BaseInput :label="$t('item_list')" v-model="txtItemList" readonly/>
      </v-col>
      <v-col md="1">
      </v-col>
      <v-col md="2">
        <v-text-field :readonly="showMapping" :clearable="!showMapping" :background-color="showMapping ? 'grey lighten-2' : ''" ref="txtScanBuyerPallet" v-model="txtScanBuyerPallet" @keypress.enter="onScanBuyerPallet()" dense :hide-details="true" :outlined="false" :label="$t('scan_buyer_pallet')" />
      </v-col>
      <v-col md="2" class="d-flex justify-start">
        <BaseButton icon_type="bc_scan" :btn_text="$t('scan')" @onclick="onScanBuyerPallet()" />
        <v-spacer></v-spacer>
        <BaseButton icon_type="clear" :btn_text="$t('clear')" @onclick="onClear_2()" />
      </v-col>
    </v-row>
  </v-card>
  <v-card class="px-5 py-0 mb-3" v-show="showMapping">
    <v-row class="pt-1" dense>  
        <v-col md="6">      
          <v-row class="pt-1" dense>        
            <v-col md="4">
              <v-text-field ref="txtBoxBarCode" v-model="txtBoxBarCode" autofocus @keypress.enter="onScanPallet('1')" dense :hide-details="true" :outlined="false" :clearable="true" :label="$t('scan_processing_box')" />
            </v-col>
            <v-col md="2" class="d-flex justify-start">
              <BaseButton icon_type="set" :btn_text="$t('scan')" @onclick="onScanPallet('1')" />
            </v-col>
            <v-col md="2">
              <BaseInput :label="$t('box_number')" v-model="txtProcessBoxNumber" number="0" readonly />
            </v-col>
            <v-col md="2">
              <BaseInput :label="$t('box_qty')" v-model="txtProcessBoxQty" number="0" readonly />
            </v-col>
            <v-col md="2" class="d-flex justify-end">
              <BaseButton icon_type="delete" :btn_text="$t('delete')" @onclick="onDelete('1')" />            
            </v-col>
          
          </v-row>
          
          <v-row class="pt-1" dense>
            <v-col md="12">
              <DataGridView
                ref="grdDetail01"                   
                select_mode="Single"
                :auto_load="true"
                :max_height="heightGrdDetail01"
                sel_procedure="LG_SEL_MEPD050_TAB02_1_NOCACHE"   
                @setDataSource="onAfterLoad(1)"        
              :filter_paras="[this.txtRandPointID]" 
                :header="[
                  {dataField: 'PK',caption: this.$t('pk'), allowEditing: false, alignment: 'center',  visible: false },
                  {dataField: 'SEQ',caption: this.$t('seq'), allowEditing: false, alignment: 'center', },
                  {dataField: 'ITEM_BC',caption: this.$t('processing_box '), allowEditing: false, alignment: 'center', },
                  {dataField: 'CAVITY_CODE',caption: this.$t('cavity_code'), allowEditing: false, alignment: 'center'},   
                  {dataField: 'WEEK',caption: this.$t('week'), allowEditing: false, alignment: 'center'},
                  {dataField: 'BOX_QTY',caption: this.$t('box_qty'), allowEditing: false, alignment: 'center', dataType: 'number', formatFloat: 0, },
                  {dataField: 'REMAIN_QTY',caption: this.$t('remain_qty'), allowEditing: false, alignment: 'center', dataType: 'number', formatFloat: 0, },
                  {dataField: 'MAP_QTY',caption: this.$t('map_qty'), allowEditing: false, alignment: 'center', dataType: 'number', formatFloat: 0, },
                  {dataField: 'MAP_YN',caption: this.$t('map_yn'), allowEditing: false, alignment: 'center'},
                ]"
              />
            </v-col>
          </v-row>
        </v-col>
        <v-col md="6">      
          <v-row class="pt-1" dense>        
            
            <v-col md="4">
              <v-text-field ref="txtBuyerBarcode" v-model="txtBuyerBarcode" @keypress.enter="onScanPallet('2')" dense :hide-details="true" :outlined="false" :clearable="true" :label="$t('scan_buyer_box')" />
            </v-col>
            <v-col md="2" class="d-flex justify-start">
              <BaseButton icon_type="set" :btn_text="$t('scan')" @onclick="onScanPallet('2')" />
            </v-col>
            
            <v-col md="2" >
              <BaseInput :label="$t('box_number')" v-model="txtInternalBoxNumber" number="0" readonly />
            </v-col>
            <v-col md="2" >
              <BaseInput :label="$t('box_qty')" v-model="txtInternalBoxQty" number="0" readonly />
            </v-col>
             <v-col md="2" class="d-flex justify-start">
              <BaseButton icon_type="delete" :btn_text="$t('delete')" @onclick="onDelete('2')" />         
            </v-col>
          
            
          </v-row>
          
          <v-row class="pt-1" dense>
            <v-col md="12">
              <DataGridView
                ref="grdDetail02"                   
                select_mode="Single"
                :auto_load="true"
                :max_height="heightGrdDetail01"
                sel_procedure="LG_SEL_MEPD050_TAB02_2_NOCACHE"  
                @setDataSource="onAfterLoad(2)"             
              :filter_paras="[this.txtRandPointID]" 
                :header="[
                  {dataField: 'PK',caption: this.$t('pk'), allowEditing: false, alignment: 'center',  visible: false },
                  {dataField: 'SEQ',caption: this.$t('seq'), allowEditing: false, alignment: 'center', },
                  {dataField: 'ITEM_BC',caption: this.$t('buyer_box '), allowEditing: false, alignment: 'center', },
                  {dataField: 'BC_SEQ',caption: this.$t('box_seq '), allowEditing: false, alignment: 'center', },
                  {dataField: 'BOX_QTY',caption: this.$t('box_qty'), allowEditing: false, alignment: 'center', dataType: 'number', formatFloat: 0, },
                  {dataField: 'REMAIN_QTY',caption: this.$t('remain_qty'), allowEditing: false, alignment: 'center', dataType: 'number', formatFloat: 0, },
                  {dataField: 'MAP_QTY',caption: this.$t('map_qty'), allowEditing: false, alignment: 'center', dataType: 'number', formatFloat: 0, }                
                ]"
              />
            </v-col>
          </v-row>
        </v-col>
    </v-row>  
    <v-row class="pt-1" dense>
        <v-col md="2">              
        </v-col>
        <v-col md="1">
          <BaseInput :label="$t('mapped_box')" v-model="txtMapBoxNumber" number="0" readonly />
        </v-col>
        <v-col md="1">
          <BaseInput :label="$t('mapped_qty')" v-model="txtMapBoxQty" number="0" readonly />
        </v-col>
        <v-col md="2">
          <BaseDatePicker v-model="mapDate" default :label="$t('date')"></BaseDatePicker>            
        </v-col>
        <v-col md="3">
          <BaseInput readonly :label="$t('checker')" v-model="empName" :placeholder="$t('doubleclick_to_get_checker')" @dblClick="$refs.refEmployeeDialog.dialogIsShow = true;">
            <template v-slot:append>
              <div class="d-flex">
                <BaseIcon icon_size icon_type="popup" @click="$refs.refEmployeeDialog.dialogIsShow = true;" />
              </div>
            </template>
          </BaseInput>
        </v-col>
        <v-col md="3" class="d-flex justify-end">              
          <BaseButton icon_type="search" :btn_text="$t('search')" @onclick="onSearch" v-show="false"/>
          <BaseButton icon_type="process" :btn_text="$t('map_data')" @onclick="onMapping"/>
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
            :max_height="heightGrdDetail02"      
            @setDataSource="onAfterLoadMapping01"
            sel_procedure="LG_SEL_MEPD050_TAB02_MAP_NOCACHE"
            upd_procedure=""
            :filter_paras="[this.txtRandPointID]" 
            :update_paras="[
              
            ]"                  
            :header="[
              {dataField: 'SEQ',caption: this.$t('seq'), allowEditing: false, alignment: 'center', allowMerge: true },
              {dataField: 'INT_ITEM_BC',caption: this.$t('processing_box'), allowEditing: false, alignment: 'center', allowMerge: true},
              {dataField: 'INT_BOX_QTY',caption: this.$t('processing_box_qty'), allowEditing: false, alignment: 'center', dataType: 'number', formatFloat: 0, allowMerge: true},
              {dataField: 'INT_REMAIN_QTY',caption: this.$t('remain_box_qty'), allowEditing: false, alignment: 'center', dataType: 'number', formatFloat: 0, allowMerge: true},
              {dataField: 'INT_MAP_QTY',caption: this.$t('mapped_qty'), allowEditing: false, alignment: 'center', dataType: 'number', formatFloat: 0, allowMerge: true},
              {dataField: 'BAL_QTY',caption: this.$t('processing_box_balance'), allowEditing: false, alignment: 'center', dataType: 'number', formatFloat: 0, allowMerge: true},
              {dataField: 'SEQ2',caption: this.$t('seq'), allowEditing: false, alignment: 'center', },
              {dataField: 'BUYER_ITEM_BC',caption: this.$t('buyer_internal_box'), allowEditing: false, alignment: 'center', },
              {dataField: 'BUYER_BOX_QTY',caption: this.$t('buyer_box_qty'), allowEditing: false, alignment: 'center', dataType: 'number', formatFloat: 0, },
              {dataField: 'MAP_QTY',caption: this.$t('map_qty'), allowEditing: false, alignment: 'center', dataType: 'number', formatFloat: 0, },
              {dataField: 'CRT_DT',caption: this.$t('mapping_time'), allowEditing: false},
            ]"
          />

        </v-col>
    </v-row>
  </v-card>
  <ScanConfirmDialog ref="refScanConfirm" :dialogInfo="[$t('cavity_or_week_not_same_do_you_want_continue'),'warning']" @onConfirm="onConfirmScan()" @onDisConfirm="onDisConfirmScan()" />
  <EmployeeDialog ref="refEmployeeDialog" @callBackData="callBackEmployee" :multiSelectMode="false" />
  <DeleteScanConfirmDialog ref="refDeleteScanConfirm" :dialogInfo="[$t('do_you_want_delete_scan'),'warning']" @onConfirm="onDeleteScan()" />  
</v-container>
</template>

<script>
export default {
  name: "pallet-creation-dialog",
  components: {    
    ScanConfirmDialog: () => import("@/components/dialog/ConfirmDialog"),
    EmployeeDialog: () => import("@/components/dialog/EmployeeDialog"),
    DeleteScanConfirmDialog: () => import("@/components/dialog/ConfirmDialog"),
  },

  props: {},

  data: () => ({
    txtProcessBoxNumber: 0,
    txtProcessBoxQty: 0,
    txtInternalBoxNumber: 0,
    txtInternalBoxQty: 0,
    txtMapBoxNumber: 0,
    txtMapBoxQty: 0,
    txtBoxBarCode: null,
    txtBuyerBarcode: null,
    empName: null,
    empPK: null,
    palletPK: null,

    mapDate: '',

    txtRandPointID: 0, //1660386528576682,
    txtRandExecKey: 0,

    objClick: "",

    txtScanGDReq: null,
    txtSOList: null,
    txtItemList: null,
    txtScanBuyerPallet: null,
    txtScanBuyerPallet_2: null,
    showMapping: false,
  }),
  async created() {
    this.onCreateRand();
  },

  mounted(){
    console.log(this.user);
    this.empPK = this.user.THR_ABEMP_PK;
    this.empName = this.user.THR_ABEMP_PK ? this.user.USER_NAME : "";
  },

  computed: {
    user() {
      return this.$store.getters["auth/user"];
    },
    heightGrdDetail01() {
      return this.windowHeight * 0.32;
    },
    heightGrdDetail02() {
      return this.windowHeight * 0.32;
    },
  },

  watch: {
    txtScanBuyerPallet_2(val){
      if (val){
        this.showMapping = true;
      }
      else{
        this.showMapping = false;
      }
    }
  },

  methods: {
    async onScanGDReq(){
      if(this.showMapping){
        return;
      }

      if(!this.txtScanBuyerPallet_2){
        await this._dsoCall({type: "process", updpro: "LG_PRO_MEPD050_TAB02_SCAN_GD_REQ", para: [this.txtScanGDReq]}, "update", false).then((res) => {
          if(res.length){
            console.log(res);
            let key = "", so_list = "", item_list = "";
            res.forEach(row => {
              so_list += key + row.PO_NO;
              item_list += key + row.ITEM_CODE;
              key = ", ";
            });

            this.txtSOList = so_list;
            this.txtItemList = item_list;
            this.$refs.txtScanBuyerPallet.focus();
          }
          else{
            this.showNotification("danger", this.$t("warning"), this.$t("scan_gd_request_is_not_available"), 100);
          }
        });
      }
    },
    
    async onScanBuyerPallet(){
      if(this.showMapping){
        return;
      }

      if(this.txtScanBuyerPallet_2){
        this.$refs.txtScanGDReq.focus();
      }
      else{
        await this._dsoCall({type: "process", updpro: "LG_PRO_MEPD050_TAB02_SCAN_PALLET", para: [this.txtScanBuyerPallet, this.txtSOList, this.txtItemList]}, "update", false).then((res) => {
          if(res.length){
            console.log(res);

            this.txtSOList = res[0].PO_NO;
            this.txtItemList = res[0].ITEM_CODE;
            this.txtScanBuyerPallet = res[0].PALLET_SCAN;
            this.txtScanBuyerPallet_2 = res[0].PALLET_SCAN;
            this.$refs.txtBoxBarCode.focus();
          }
          else{
            this.showNotification("danger", this.$t("warning"), this.$t("scan_buyer_pallet_barcode_is_not_available"), 100);
          }
        });
      }
    },
    
    onClear_2(){
      this.txtScanGDReq = null;
      this.txtScanBuyerPallet = null;
      this.txtScanBuyerPallet_2 = null;
      this.txtSOList = null;
      this.txtItemList = null;
      this.onClear();
      this.$refs.txtScanGDReq.focus();    
    },

    onAfterLoad(id) {
      if (id == 1)
      {
        var totalQty = 0;
        var lstData = this.$refs.grdDetail01.getDataSource();
        this.txtProcessBoxNumber = lstData.length ;
        $.each(lstData, function () {
            totalQty += this.REMAIN_QTY;
        });
        this.txtProcessBoxQty = totalQty;

      }
      else if (id == 2)
      {
        var totalQty = 0;
        var lstData = this.$refs.grdDetail02.getDataSource();
        this.txtInternalBoxNumber = lstData.length ;
        $.each(lstData, function () {
            totalQty += this.REMAIN_QTY;
        });
        this.txtInternalBoxQty = totalQty;        
      }
      
    },

     onAfterLoadMapping01(){
        var totalQty = 0;
        var boxNumber = 0;
        
        var lstData = this.$refs.grdMapping01.getDataSource();
        
        $.each(lstData, function () {
            totalQty += this.MAP_QTY;
            if (Number(this.BOX_SEQ) == 1)
            {
              boxNumber = boxNumber + 1;
            }
        });
        this.txtMapBoxNumber = boxNumber ;
        this.txtMapBoxQty = totalQty;
    },

    onDelete(obj)
    {
      if (obj == "1")
      {
        if (this.$refs.grdDetail01.getSelectRowsData().length == 0) {
          this.$refs.alertDialog.showAlert("warning", "warning", "pls_choose_one_detail_to_delete");
          return;
        }
        else
        {
          this.objClick = "1";
          this.$refs.refDeleteScanConfirm.dialogIsShow = true;
        } 
      }
      else if (obj == "2")
      {
        if (this.$refs.grdDetail02.getSelectRowsData().length == 0) {
          this.$refs.alertDialog.showAlert("warning", "warning", "pls_choose_one_detail_to_delete");
          return;
        }
        else
        {
          this.objClick = "2";
          this.$refs.refDeleteScanConfirm.dialogIsShow = true;
        } 
      }
      
      
    },

     async onDeleteScan()
    {
  
      let selectedData = null;
      if (this.objClick == "1")
      {
        selectedData = this.$refs.grdDetail01.getSelectRowsData();
      }
      else if (this.objClick == "2") 
      {
        selectedData = this.$refs.grdDetail02.getSelectRowsData();   
      }

      let pks = selectedData.map(q => {
        return q["PK"];
      }).join('/');
     
      const dso = {
        type: "process",
        updpro: "LG_PRO_MEPD050_TAB02_DELETE_SCAN_1",
        para: [this.objClick, pks, this.txtRandPointID ],
      };
      let row = await this._dsoCall(dso, 'delete', false);
      if (row) {
        this.showNotification("success","Information", this.$t(row[0].STATUS_NM));
        this.$refs.grdDetail01.loadData();
        this.$refs.grdDetail02.loadData();
        this.$refs.grdMapping01.loadData();
      }
    },
    
    onCreateRand() {
      this.txtRandPointID =
        new Date().getTime().toString() +
        (parseInt(Math.random() * 1000) + 1).toString();
      // this.txtRandExecKey =
      //   new Date().getTime().toString() +
      //   (parseInt(Math.random() * 1000) + 1).toString();
    },

    async onConfirmScan()
    {
        this.$refs.grdDetail01.loadData();
        this.$refs.grdDetail02.loadData();
        this.$refs.grdMapping01.loadData();
    },
    async onDisConfirmScan()
    {
      const res = await this._callProcedure("LG_PRO_MEPD050_TAB02_SCAN_NOCACHE", ['3', this.palletPK, this.txtRandPointID]);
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
                    "LG_PRO_MEPD050_TAB02_SCAN_NOCACHE",
                    [
                      scan_type,
                      this.txtSOList, this.txtScanBuyerPallet_2,
                      scan_type == '1' ? this.txtBoxBarCode :  this.txtBuyerBarcode,
                      this.txtRandPointID
                    ]
                  );
                  
                  if (res.length > 0) {
                    if (res[0].STATUS == '000') {
                      if (scan_type == '1')
                      {
                        let seq = this.$refs.grdDetail01.getDataSource().length + 1;
                        this.$refs.grdDetail01.addRowStruct({
                          PK: res[0].PK,
                          SEQ: seq,
                          ITEM_BC: res[0].ITEM_BC,                       
                          CAVITY_CODE: res[0].CAVITY_CODE,
                          WEEK: res[0].WEEK,
                          BOX_QTY: res[0].BOX_QTY,
                          REMAIN_QTY: res[0].REMAIN_QTY,
                          MAP_YN: res[0].MAP_YN,
                          MAP_QTY: 0,
                        });
                        this.txtProcessBoxNumber = Number(this.txtProcessBoxNumber) + 1 ;         
                        this.txtProcessBoxQty = Number(this.txtProcessBoxQty) + Number(res[0].REMAIN_QTY) ; 
                      }
                      else
                      {
                        let seq = this.$refs.grdDetail02.getDataSource().length + 1;
                        this.$refs.grdDetail02.addRowStruct({
                          PK: res[0].PK,
                          SEQ: seq,
                          ITEM_BC: res[0].ITEM_BC,                       
                          BOX_QTY: res[0].BOX_QTY,
                          REMAIN_QTY: res[0].REMAIN_QTY,
                          MAP_QTY: 0,                        
                        });

                        this.txtInternalBoxNumber = Number(this.txtInternalBoxNumber) + 1 ;         
                        this.txtInternalBoxQty = Number(this.txtInternalBoxQty) + Number(res[0].REMAIN_QTY) ; 
                      }
                    }
                    else if (res[0].STATUS == '888')
                    {
                      this.palletPK = res[0].PK;
                      this.$refs.refScanConfirm.dialogIsShow = true;
                    }
                    else {
                      if (res[0].STATUS_NM != null && res[0].STATUS_NM != "") {
                        this.showNotification(
                          "danger",
                          res[0].STATUS_NM,
                          "",
                          4000
                        );
                      }
                    }
                  }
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
    },

    onSearch(){
      this.$refs.grdMapping01.loadData();
    },

    async onMapping(){
      if(this.$refs.grdDetail01.getDataSource().length == 0){
        this.showNotification("danger", this.$t("warning"), this.$t("please_scan_process_box_first"), 100);
        return;
      }
      if(this.$refs.grdDetail02.getDataSource().length == 0){
        this.showNotification("danger", this.$t("warning"), this.$t("please_scan_internal_box_first"), 100);
        return;
      }
      
      const dso = {
        type: "process",
        updpro: "LG_PRO_MEPD050_TAB02_MAPPING",
        para: [this.txtRandPointID],
      };
      let row = await this._dsoCall(dso, "update", false);
      if (row) {
        this.showNotification("success", "Information", this.$t("success")); 
        this.$refs.grdDetail01.loadData();
        this.$refs.grdDetail02.loadData();
        this.$refs.grdMapping01.loadData();       
      }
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
        await this._dsoCall({type: "process", updpro: "LG_PRO_MEPD050_TAB02_CONFIRM_NOCACHE", para: [this.txtRandExecKey,this.txtRandPointID, this.mapDate, this.empPK]}, "update", false).then((res) => {
          if(res.length){
              if (this._hasValue(res[0].STATUS)) {
                this.showNotification(res[0].STATUS == "1" ? "success" : "warning",res[0].STATUS_NM,4000);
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
      await this._dsoCall({type: "process", updpro: "LG_PRO_MEPD050_TAB02_CLEAR", para: [this.txtRandPointID]}, "update", false).then((res) => {
        if(res.length){
            if (this._hasValue(res[0].STATUS)) {
              this.showNotification(res[0].STATUS == "1" ? "success" : "warning",res[0].STATUS_NM,4000);
            }                     
          this.onNew();
        }
      });
      
    },

    onNew() {
      this.onCreateRand();
      this.$refs.grdDetail01.Clear();
      this.$refs.grdDetail02.Clear();
      this.$refs.grdMapping01.Clear();
    },

    callBackEmployee(data){
      this.empPK = data.PK;
      this.empName = data.FULL_NAME;
    },
  },
};
</script>