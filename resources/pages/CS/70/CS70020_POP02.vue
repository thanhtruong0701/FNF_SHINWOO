<template>
  <v-container fluid class="px-0 pt-0" v-resize="onResize">
    <v-dialog id="stock detail" max-width="1500" v-model="dialogIsShow" > 
      <v-card>
      <v-card-title background-color="primary-gradient" class="headline primary-gradient white--text py-2">{{ $t('stock_detail') }}
         <v-spacer></v-spacer>
         <v-icon dark @click="dialogIsShow = false">mdi-close-thick</v-icon>
      </v-card-title>
        <v-card-text class="pa-0">
          <v-container>   
            <v-card class="pa-2 pt-0" v-show="true">
                  <v-row>
                    <v-col cols="3">
                      <BaseSelect
                        :label="$t('storage_type')"
                        v-model="STORAGE_TYPE"
                        :lstData="lstStorageType"
                        item-text="NAME"
                        item-value="CODE"
                        readonly
                      />
                    </v-col>
                     <v-col cols="3">
                      <BaseInput v-model="stockStorageName" :label="$t('storage_name')" @keyPressEnter="$refs.grdStock.loadData()" />
                    </v-col>
                    <v-col cols="3">
                      <BaseInput v-model="stockLocID" :label="$t('loc_id')" @keyPressEnter="$refs.grdStock.loadData()" />
                    </v-col>
                    
                    <v-col cols="3">
                      <v-row>
                        <v-spacer></v-spacer>
                        <BaseButton
                          icon_type="search"
                          :btn_text="$t('search')"
                          @onclick="$refs.grdStock.loadData()"
                        />
                        <BaseButton
                          icon_type="select"
                          :btn_text="$t('select')"
                          @onclick="onSelect()"
                        />
                      </v-row>
                    </v-col>
                  </v-row>
                  <v-row>
                    <v-col cols="3">
                      <BaseInput v-model="stockRONo" :label="$t('ro_no')" />
                    </v-col>
                    <v-col cols="3">
                      <BaseInput v-model="stockItem" :label="$t('item')" />
                    </v-col>
                    <v-col cols="3">
                      <BaseInput v-model="stockLotNo" :label="$t('lot_no')" />
                    </v-col>
                    <v-col cols="1">
                      <BaseDatePicker v-model="stockExpDate" :label="$t('exp_date')" />
                    </v-col>
                    <v-col cols="1">
                      <BaseDatePicker v-model="manuExpDate" :label="$t('manu_date')" />
                    </v-col>
                     <v-col cols="1">
                      <BaseSelect
                        :label="$t('stock_qty')"
                        v-model="STOCK_QTY_OPT"
                        :lstData="lstStockQty"
                        item-text="NAME"
                        item-value="CODE"
                      />
                    </v-col>
                  </v-row>
                  <v-row style="margin-top: 20px">
                    <v-col>
                      <DataGridView
                        ref="grdStock"
                        :header="[
                          {
                            dataField: 'STORAGE_TYPE_NM',
                            caption: $t('storage_type_nm'),
                            allowEditing: false,
                          },
                          {
                            dataField: 'STRG_NAME',
                            caption: $t('strg_name'),
                            allowEditing: false,
                          },
                          {
                            dataField: 'LOCATION_ID',
                            caption: $t('location_id'),
                            allowEditing: false,
                            fixed: true
                          },

                          {
                            dataField: 'PALLET_NO',
                            caption: $t('pallet_no'),
                            allowEditing: false,
                          },
                          {
                            dataField: 'GRADE',
                            caption: $t('grade'),
                            allowEditing: false,
                          },
                          {
                            dataField: 'PLT_TYPE',
                            caption: $t('pallet_type'),
                            allowEditing: false,
                          },
                          
                          {
                            dataField: 'CONSIGNOR',
                            caption: $t('consignor'),
                            allowEditing: false,
                          },
                          {
                            dataField: 'RO_NO',
                            caption: $t('ro_no'),
                            allowEditing: false,
                          },
                          {
                            dataField: 'RO_DATE',
                            caption: $t('ro_date'),
                            dataType: 'date',
                          },
                          {
                            dataField: 'CATEROGY',
                            caption: $t('category'),
                            allowEditing: false,
                          },

                          {
                            dataField: 'ITEM_CODE',
                            caption: $t('item_code'),
                            allowEditing: false,
                          },
                          {
                            dataField: 'ITEM_NAME',
                            caption: $t('item_name'),
                            allowEditing: false,
                          },
                           {
                            dataField: 'UOM',
                            caption: $t('uom'),
                            allowEditing: false,
                          },
                          {
                            dataField: 'WEIGHT_UNIT',
                            caption: $t('weight_unit'),
                            allowEditing: false,
                            formatFloat: f_num1,
                          },
                          {
                            dataField: 'QTY',
                            caption: $t('qty'),
                            allowEditing: false,
                            formatFloat: f_num2,
                            summaryType: 'sum' 
                          },
                          {
                            dataField: 'TOTAL_WEIGHT',
                            caption: $t('total_weight'),
                            allowEditing: false,
                            formatFloat: f_num3,
                            summaryType: 'sum' 
                          },

                          {
                            dataField: 'P_SIZE',
                            caption: $t('p_size'),
                            allowEditing: false,
                          },
                          {
                            dataField: 'LOT_NO',
                            caption: $t('lot_no'),
                            allowEditing: false,
                          },
                          
                          {
                            dataField: 'EXPIRE_DATE',
                            caption: $t('expire_date'),
                            allowEditing: false,
                            dataType: 'date',
                          },
                          {
                            dataField: 'MANUFACT_DATE',
                            caption: $t('manufact_date'),
                            allowEditing: false,
                            dataType: 'date',
                          },

                          {
                            dataField: 'DESCRIPTION',
                            caption: $t('description'),
                          },
                          {
                            dataField: 'PK',
                            caption: $t('pk'),
                            visible: false,
                          },
                        ]"
                        sel_procedure="CW_SEL_CS70020_POP02_1_NOCACHE"
                        :filter_paras="[
                          TCO_BUSPARTNER_PK,
                          STORAGE_TYPE,
                          stockStorageName,
                          stockLocID,
                          stockRONo,
                          stockItem,
                          stockLotNo,
                          stockExpDate,
                          manuExpDate,
                          STOCK_QTY_OPT                     
                        ]"
                        :max_height="limitHeight * 0.8"
                        @is_process="isProcessing = $event"
                        select_mode="Multiple"
                      />
                    </v-col>
                  </v-row>             
              </v-card>
            </v-container>
          </v-card-text>
        </v-card>
      </v-dialog>
  </v-container>   
</template>
<script>

export default {
  layout: "default",
  middleware: "user",
  
  components: {
  },
  data: () => ({

    dialogIsShow: false,
    lstCompany: [],
    lstStockQty: [{CODE: '1', NAME: ' > 0'}, {CODE: '0', NAME: ' = 0'}, {CODE: '', NAME: ' All'}],
    lstStorageType: [],
    lstBiz2: [],
    TCO_COMPANY_PK: null,
    TCO_BUSPLACE_PK: null,
    TCO_BUSPARTNER_PK: "",
    STORAGE_TYPE: null,
    STOCK_QTY_OPT: "1",
    
    stockStorageName: null,
    stockLocID: null,
    stockRONo: null,
    stockLotNo: null,
    stockExpDate: null,
    manuExpDate: null,
    stockItem: null,

    locatoinStorageName: null,
    locatoinLocID: null,

    itemsCount: 0,
    old_mdata: {},
    objClick: "",

    f_num1: 0,
    f_num3: 0,
    f_num2: 0,
  }),

  computed: {
    user() {
      return this.$store.getters["auth/user"];
    },
    limitHeight() {
      return this.windowHeight * 0.55;
    },
    cwCommonParam() {
      return {...this.$store.getters["auth/cwCommonParam"]}
    }
  },
  mounted() {
    this.loadCommentCode();
    this.f_num1 = this.cwCommonParam.CW_F_NUM1;
    this.f_num2 = this.cwCommonParam.CW_F_NUM2;
    this.f_num3 = this.cwCommonParam.CW_F_NUM3;
  },

  watch: {
    dialogIsShow(val)
    {
     if (val)
     {   
       this.STOCK_QTY_OPT = "1";
     }
     else     
     {   
       try{
         this.$refs.grdStock.Clear();
      }
      catch
      {
      }              
      
     }
   },

  },

  methods: {
   
    callBackData(_data) {
      this.$emit("callBackData", _data);
      this.dialogIsShow = false;
    },
   
    async loadCommentCode() {     
      let lstCommoncode = await this._getCommonCode2(
        ["LGIN0220"],
        this.user.TCO_COMPANY_PK
      );
      this.lstStorageType = lstCommoncode[0];
    },

    onSelect()
    {
      this.callBackData(this.$refs.grdStock.getSelectRowsData());
    }, 
  },
};
</script>
