<!--===[B][template]============================================================ [B][template] =========================================================[B][template]===-->
<template>
  <v-container fluid class="pa-0" v-resize="onResize">
    <!--===[B][layout]===-->
    <v-row dense>
      <v-col cols="12" class="pt-2">
        <v-row dense justify="start">
          <v-col cols="2">
            <BaseInput :label="$t('acc_code')" v-model="accCode" />
          </v-col>
          <v-col cols="3">
            <BaseInput :label="$t('acc_name')" v-model="accName" />
          </v-col>
          <v-col cols="3">
          </v-col>
          <v-col cols="1">

          </v-col>
          <v-col cols="3">
            <div class="d-flex justify-end">
              <BaseButton icon_type="search" :btn_text="$t('search')" @onclick="onSearch" :disabled="isProcessing" />
              <BaseButton icon_type="new" :btn_text="$t('new')" @onclick="onAddTab" :disabled="isProcessing" />
              <BaseButton icon_type="delete" :btn_text="$t('delete')" @onclick="onDeleteTab" :disabled="isProcessing" />
              <BaseButton icon_type="save" :btn_text="$t('save')" @onclick="onSaveTab" :disabled="isProcessing" />
            </div>
          </v-col>
        </v-row>
        <v-row justify="end">
          <v-col cols="12">
            <DataGridView ref="gridTab" :header="[
            { dataField: 'BANK_ID', 
              caption: this.$t('bank_id'),   
              width: '100', 
              allowEditing: true, 
              cssClass: 'cell-align-center', 
            },
            { dataField: 'BANK_NAME', caption: this.$t('bank_name'), width: '300', allowEditing: true },
            { dataField: 'BANK_FNAME', caption: this.$t('bank_fname'), width: '600', allowEditing: true },
            { dataField: 'ACTIVE_YN', caption: this.$t('active_yn'), width: '100', allowEditing: true, dataType: 'checkbox', }
          ]" sel_procedure="AC_SEL_6097120_NOCACHE" upd_procedure="AC_UPD_6097120"
            select_mode="Single" :update_paras="['PK','BANK_ID', 'BANK_NAME', 'BANK_FNAME', 'ACTIVE_YN']" :auto_load="false"
            :filter_paras="[this.accCode, this.accName]" @onSelectionChanged="selectionGrid" :filterRow="true" />
          </v-col>
          
        </v-row>


      </v-col>
    </v-row>
    <!--===[E][layout]===-->
    <!--===[B][include component tag]===-->
    <GwLoading :visible="gwLoading" />
    <!--===[E][include component tag]===-->
  </v-container>
</template>

<!--===[E][template]============================================================ [E][template] =========================================================[E][template]===-->
<!--===[B][script]============================================================== [B][script] ===========================================================[B][script]===-->
<script>
/*===[B][import components address]==================*/
/*===[E][import components address]==================*/
export default {
  /*===[B][components]===================*/
  components: {
  },
  /*===[B][data]=========================*/
  data: () =>
  ({
    gwLoading: false,
    accCode:"",
    accName:""

  }),
  /*===[B][created]======================*/
  async created() {

  },
  /*===[B][watch]========================*/
  watch: {},
  /*===[B][computed]======================*/
  computed: {
    user() {
      return this.$store.getters["auth/user"]
    },
    initHeight() {
      return this._calculateHeight(this.formContainerHeight, 65);
    },

  },
  /*===[B][mounted]======================*/
  mounted() { },
  /*===[B][methods]======================*/
  methods: {
    /*===[B][event click]==============*/
    onSearch() {
      this.$refs.gridTab.loadData();
    },
    selectionGrid() {

    },
    onAddTab(){
      this.$refs.gridTab.addRowStruct({
                          PK:           '',
                          BANK_ID:  '',
                          BANK_NAME:    '',
                          BANK_FNAME:     '',
                          ACTIVE_YN:    'Y',

                        },
                        0
                    );
        // this.selectedItemAcc = {...item};
    },
    onDeleteTab(){
      this.$refs.gridTab.deleteRows();
    },
    onSaveTab(){
      this.$refs.gridTab.saveData();
    }
  }
};
</script>
<!--===[E][script]============================================================== [E][script] ===========================================================[E][script]===-->
<!--=================================================================
[Form info: 6097120 Bank Management]
[create][vng-154/dvg 2023.02.15 
*********************Modify info********************** 

****************************************************** 
=====================================================================-->
