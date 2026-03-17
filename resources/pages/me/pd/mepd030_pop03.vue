<template>
  <v-dialog id="pallet-dialog" max-width="1200" v-model="dialogIsShow">
    <v-card>
      <v-card-title class="headline primary-gradient white--text py-2">
        <span>{{ $t("pallet_list", "common") }}</span>
        <v-spacer></v-spacer>
        <v-icon dark @click="dialogIsShow = false">mdi-close-thick</v-icon>
      </v-card-title>
      <v-container fluid class="pt-0">
        <v-row no-gutters>
          <v-col md="12">
            <!-- Search Panel -->
            <v-row align="center" justify="space-between">
              <v-col md="12">
                    <v-row dense align="center">
                      <v-col md="3">
                        <BaseInput :label="$t('pallet_or_box_no')" v-model="pbNo" @keyPressEnter="onSearch"/>
                      </v-col>
                      <v-col md="1">
                        <BaseDatePicker v-model="fromDate" :label="$t('from_date')" pretoday="7"/>
                      </v-col>
                      <v-col md="1">
                        <BaseDatePicker v-model="toDate" :label="$t('to_date')" today/>
                      </v-col>
                      <v-col md="2">
                        <BaseInput :label="$t('item')" v-model="item" @keyPressEnter="onSearch"/>
                      </v-col>
                      <v-col md="2">
                        <BaseInput :label="$t('revision')" v-model="revision" @keyPressEnter="onSearch"/>
                      </v-col>
                      <v-col md="1" class="d-flex justify-center">
                        <BaseCheckbox :label="$t('user')" v-model="userYN" true-value="Y" false-value="N"/>
                      </v-col>
                      <v-col md="2" class="d-flex justify-end">
                        <BaseButton icon_type="search" :disabled="isProcessing" @onclick="onSearch" />
                        <BaseButton icon_type="select" :disabled="isProcessing" @onclick="callBackData" />
                      </v-col>
                    </v-row>
              </v-col>
            </v-row>

            <!-- Table -->
            <v-row align="center" justify="center">
              <v-col md="12" class="py-0">
                <DataGridView
                  ref="grdPallet"
                  select_mode="Single"
                  :max_height="600"
                  :header="[ 
                    {
                      dataField: 'PALLET_NO',
                      caption: this.$t('pallet_no'),
                    },
                    {
                      dataField: 'WORK_DATE',
                      caption: this.$t('date'),
                      dataType: 'date',
                      format: this.curLang.DATE_FORMAT,
                    },
                    {
                      dataField: 'ITEM_NAME',
                      caption: this.$t('item_name'),
                    },
                    {
                      dataField: 'BOX',
                      caption: this.$t('box'),
                      dataType: 'number',
                      formatFloat: 0,
                    },
                    {
                      dataField: 'BOX_QTY',
                      caption: this.$t('box_qty'),
                      dataType: 'number',
                      formatFloat: 0,
                    },
                    {
                      dataField: 'REVISION_NO',
                      caption: this.$t('revision'),
                    },
                    {
                      dataField: 'CRT_BY',
                      caption: this.$t('creator'),
                    },
                  ]"
                  sel_procedure="LG_SEL_MEPD030_POP3_S_NOCACHE"
                  :filter_paras="[
                    this.pbNo,
                    this.fromDate,
                    this.toDate,
                    this.item,
                    this.revision,
                    this.userYN,
                  ]"
                  @cellDblClick="callBackData"
                />
              </v-col>
            </v-row>
          </v-col>
        </v-row>
      </v-container>
    </v-card>
  </v-dialog>
</template>

<script>
export default {
  name: "pallet-dialog",

  data: () => ({
    dialogIsShow: false,
    pbNo: null,
    fromDate: null,
    toDate: null,
    item: null,
    revision: null,
    userYN: "Y",
  }),

  computed: {
    user() {
      return this.$store.getters["auth/user"];
    },
  },

  watch: {
    dialogIsShow(val) {
      if (val === true) {
      }
      else {
      }
    },
  },

  methods: {
    async onSearch() {
      this.$refs.grdPallet.loadData();
    },

    callBackData() {
      this.$emit("callBackData", this.$refs.grdPallet.selectedDatas[0]);
      this.dialogIsShow = false;
    }
  }
};
</script>
