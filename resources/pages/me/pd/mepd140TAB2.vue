<template>
<v-container fluid v-resize="onResize">
   
  <v-row no-gutters class="pb-2">
        <v-col cols="12">
          <v-card class="pa-2">
            <v-row class="pt-0" dense>
              <v-col md="1">
                <BaseDatePicker v-model="mapDateFrom" default :label="$t('date_from')"></BaseDatePicker>
              </v-col>
              <v-col md="1">
                <BaseDatePicker v-model="mapDateTo" default :label="$t('date_to')"></BaseDatePicker>
              </v-col>
              <v-col md="1">
                <BaseInput  :label="$t('slip_no')" v-model="searchNo"></BaseInput>
              </v-col>             
              <v-col md="1">
                <BaseInput  :label="$t('customer_name')" v-model="customer_name"></BaseInput>
              </v-col>
              <v-col md="2">
                <BaseInput  :label="$t('item_name')" v-model="item_name"></BaseInput>
              </v-col>
               <v-col md="1">
                <BaseInput  :label="$t('delete_pallet')" v-model="from_pallet"></BaseInput>
              </v-col>
              <v-col md="1">
                <BaseInput  :label="$t('internal_pallet')" v-model="to_pallet"></BaseInput>
              </v-col>                        
            
              <v-col md="3" class="d-flex justify-end">              
                <BaseButton icon_type="search" :btn_text="$t('search')" @onclick="onSearch"/>
               
                <BaseButton icon_type="cancel" :btn_text="$t('cancel_exchange')" @onclick="onCancelDivide"/>
               
              </v-col>
            </v-row>
          </v-card>
        </v-col>
      </v-row>


   <v-row class="pt-1" dense>
    <v-col md="12">
      <DataGridView
        ref="grdChecking01"          
        select_mode="Multiple"
        :auto_load="true"
        :max_height="heightGrdDetail"  
        @setDataSource="onAfterLoadChecking" 
        @cellClickData="detailrCellClickData"                          
        sel_procedure="LG_SEL_MEPD140_TAB02_1"
        upd_procedure=""        
        :filter_paras="[this.mapDateFrom, this.mapDateTo, this.customer_name, this.searchNo, this.item_name, this.from_pallet, this.to_pallet]"  
        :update_paras="[
          'PK'
        ]"                  
        :header="[
          {dataField: 'PK',caption: 'PK', allowEditing: false, visible: false},          
          {dataField: 'SEQ',caption: this.$t('seq'), allowEditing: false, alignment: 'center', width: 50},
                
          {dataField: 'SLIP_NO',caption: this.$t('slip_no'), allowEditing: false, width: 120},
          {dataField: 'SLIP_DATE',caption: this.$t('slip_date'), allowEditing: false, width: 80, dataType: 'date'}, 
          {dataField: 'STATUS_NM',caption: this.$t('status'), allowEditing: false, alignment: 'center', width: 60},            
          {dataField: 'ITEM_CODE',caption: this.$t('item_code'), allowEditing: false, width: 80},
          {dataField: 'ITEM_NAME',caption: this.$t('item_name'), allowEditing: false, width: 150},
          {dataField: 'UOM',caption: this.$t('uom'), allowEditing: false, alignment: 'center', width: 40},
          {dataField: 'PARTNER_NAME',caption: this.$t('customer'), allowEditing: false, width: 120},                                       
          {dataField: 'LIST_DEL_PALLET',caption: this.$t('list_del_pallet'), allowEditing: false, alignment: 'left', width: 300},                        
          {dataField: 'LIST_INT_PALLET',caption: this.$t('list_int_pallet'), allowEditing: false, alignment: 'center', width: 300 },                      
          {dataField: 'PALLET_COUNT',caption: this.$t('pallet_exc_count'), allowEditing: false, alignment: 'center', dataType: 'number', formatFloat: 0, width: 50 },                                                                 
          {dataField: 'CRT_BY',caption: this.$t('crt_by'), allowEditing: false, alignment: 'center', width: 150},
        ]"
      />
    </v-col>
     <v-col md="12">
      <DataGridView
        ref="grdChecking02"          
        select_mode="Single"
        :auto_load="true"
        :max_height="heightGrdDetail2"  
        @setDataSource="onAfterLoadChecking"                         
        sel_procedure="LG_SEL_MEPD140_TAB02_2"
        upd_procedure=""        
        :filter_paras="[this.masterPK]"  
        :update_paras="[
          'PK'
        ]"                  
        :header="[
          {dataField: 'PK',caption: 'PK', allowEditing: false, visible: false},          
          {dataField: 'SEQ',caption: this.$t('seq'), allowEditing: false, alignment: 'center', width: 50},          
          {dataField: 'WH_NAME',caption: this.$t('wh_name'), allowEditing: false, alignment: 'left', width: 150},
          {caption: $t('list_from_pallet_infor'),alignment: 'center',
            columns: [            
              {dataField: 'FROM_PALLET',caption: this.$t('pallet_id'), allowEditing: false, alignment: 'left', width: 120}, 
              {dataField: 'FROM_BC_SEQ',caption: this.$t('bc_seq'), allowEditing: false, alignment: 'center', width: 80},               
              {dataField: 'FROM_BOX_COUNT',caption: this.$t('box_count'), allowEditing: false, alignment: 'center', dataType: 'number', formatFloat: 0, width: 70},                                       
              {dataField: 'FROM_PALLET_QTY',caption: this.$t('qty'), allowEditing: false, alignment: 'center', dataType: 'number', formatFloat: 0, width: 60},
              {dataField: 'FROM_LOT_NO',caption: this.$t('lot_no'), allowEditing: false, alignment: 'center', width: 100},
              {dataField: 'FROM_PO_NO',caption: this.$t('po_no'), allowEditing: false, alignment: 'center', width: 100},
               
            ],
          },
        
          {caption: $t('list_to_pallet_infor'),alignment: 'center',
            columns: [
              {dataField: 'TO_PALLET',caption: this.$t('pallet_id'), allowEditing: false, alignment: 'center', width: 120 }, 
              {dataField: 'TO_BC_SEQ',caption: this.$t('bc_seq'), allowEditing: false, alignment: 'center', width: 80},                     
              {dataField: 'TO_BOX_COUNT',caption: this.$t('box_count'), allowEditing: false, alignment: 'center', dataType: 'number', formatFloat: 0, width: 70 },                   
              {dataField: 'TO_PALLET_QTY',caption: this.$t('qty'), allowEditing: false, alignment: 'center', dataType: 'number', formatFloat: 0, width: 60 },
              {dataField: 'TO_LOT_NO',caption: this.$t('lot_no'), allowEditing: false, alignment: 'center', width: 100},
              {dataField: 'TO_PO_NO',caption: this.$t('po_no'), allowEditing: false, alignment: 'center', width: 100},
              {dataField: 'INTERNAL_YN',caption: this.$t('internal_yn'), allowEditing: false, alignment: 'center', width: 80},   
                                         
            ]
          },                                      
          {dataField: 'CRT_BY',caption: this.$t('crt_by'), allowEditing: false, alignment: 'center', width: 150},
        ]"
      />
    </v-col>
  </v-row>
  <CancelExchangeConfirmDialog ref="refCancelExchangeConfirm" :dialogInfo="[$t('do_you_want_cancel_exchange'),'warning']" @onConfirm="onCancelDivideMap()" />  
</v-container>
</template>

<script>
export default {
  name: "pallet-creation-dialog",
  components: {
    CancelExchangeConfirmDialog: () => import("@/components/dialog/ConfirmDialog"),    
  },

  props: {}, 
  data: () => ({
    lstType: [],
    mapDateFrom: '', mapDateTo: '', customer_name: '', searchNo: '', worker_name: '', item_name: '',  from_pallet: '', to_pallet: '',
    masterPK : ''
  }),
  async created() {
    this.lstType = [{PK: "", TEXT: "All" }, {PK: "Y", TEXT: "Yes" }, {PK: "N", TEXT: "No" }];
  },

  mounted(){
  },

  computed: {
    user() {
      return this.$store.getters["auth/user"];
    },
    heightGrdDetail() {
      return this.windowHeight * 0.3;
    },
     heightGrdDetail2() {
      return this.windowHeight * 0.45;
    },
  },

  methods: {
    detailrCellClickData(data) {     
      this.masterPK = data.PK;
      this.$refs.grdChecking02.loadData();
      
    },
    onAfterLoadChecking(){       
    },

    onSearch(){
      this.$refs.grdChecking01.loadData();
    },
   

    onCancelDivide(){
      if (this.$refs.grdChecking01.getSelectRowsData().length == 0) {
        this.$refs.alertDialog.showAlert("warning", "warning", "pls_choose_one_detail_to_cancel");
        return;
      }
      else
      {
        this.$refs.refCancelExchangeConfirm.dialogIsShow = true;
      } 
    },
    async onCancelDivideMap(){
      let selectedData = this.$refs.grdChecking01.getSelectRowsData();

      let pks = selectedData.map(q => {
        return q["PK"];
      }).join('/');     
      const dso = {
        type: "process",
        updpro: "LG_PRO_MEPD140_TAB01_1",
        para: ['CANCEL','', '','', pks],
      };
      let row = await this._dsoCall(dso, 'cancel', false);
      if (row) {
        this.showNotification("success","Information", this.$t(row[0].STATUS_NM));
        this.$refs.grdChecking01.loadData();
        this.$refs.grdChecking02.Clear();
        
      }
    },

  },
};
</script>